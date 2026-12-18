// Shared CRX package authentication. Used by the backend in a bounded worker before extraction.
const fs = require('node:fs');
const crypto = require('node:crypto');
const MAX_CRX = 200 * 1024 * 1024;
class HttpError extends Error { constructor(status, message) { super(message); this.status = status; } }
const letters = bytes => [...bytes].flatMap(byte => [byte >> 4, byte & 15]).map(n => String.fromCharCode(97 + n)).join('');
const idFromKey = key => letters(crypto.createHash('sha256').update(key).digest().subarray(0, 16));
function fields(buf) {
  const out = [];
  let p = 0;
  const varint = () => {
    let value = 0;
    for (let shift = 0; ; shift += 7) {
      if (p >= buf.length || shift > 49) throw new Error("Damaged header");
      const byte = buf[p++];
      value += (byte & 127) * 2 ** shift;
      if (!Number.isSafeInteger(value)) throw new Error("Damaged header");
      if (!(byte & 128)) return value;
    }
  };
  while (p < buf.length) {
    const tag = varint(), no = Math.floor(tag / 8), wire = tag % 8;
    if (!no) throw new Error("Damaged header");
    if (wire === 0) out.push({ no, num: varint() });
    else if (wire === 2) {
      const n = varint();
      if (n > buf.length - p) throw new Error("Damaged header");
      out.push({ no, bytes: buf.subarray(p, p + n) });
      p += n;
    } else if (wire === 1 || wire === 5) {
      p += wire === 1 ? 8 : 4;
      if (p > buf.length) throw new Error("Damaged header");
    } else throw new Error("Damaged header");
  }
  return out;
}
function readCrx(file) {
  const fd = fs.openSync(file, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW | fs.constants.O_NONBLOCK);
  try {
    const stat = fs.fstatSync(fd);
    if (!stat.isFile() || stat.size < 12 || stat.size > MAX_CRX) throw new HttpError(400, "The extension file is damaged or too big");
    const read = (at, size) => {
      if (at < 0 || size < 0 || at + size > stat.size) throw new HttpError(400, "The extension file is damaged");
      const bytes = Buffer.alloc(size);
      let got = 0;
      while (got < size) {
        const n = fs.readSync(fd, bytes, got, size - got, at + got);
        if (!n) throw new HttpError(400, "The extension file is damaged");
        got += n;
      }
      return bytes;
    };
    const head = read(0, 12);
    if (head.toString("latin1", 0, 4) !== "Cr24") throw new HttpError(400, "That is not a Chrome extension file");
    const version = head.readUInt32LE(4);
    const proofs = [];
    const add = (key2, signature, kind, algorithm, prefix) => {
      if (!key2.length || key2.length > 1e4 || !signature.length || signature.length > 1e4 || proofs.length >= 64) throw new Error("Invalid proof");
      const publicKey = crypto.createPublicKey({ key: key2, format: "der", type: "spki" });
      if (publicKey.asymmetricKeyType !== kind) throw new Error("Wrong signature algorithm");
      if (kind === "rsa" && (!publicKey.asymmetricKeyDetails?.modulusLength || publicKey.asymmetricKeyDetails.modulusLength < 1024 || publicKey.asymmetricKeyDetails.modulusLength > 8192)) throw new Error("Invalid RSA key");
      if (kind === "ec" && publicKey.asymmetricKeyDetails?.namedCurve !== "prime256v1") throw new Error("Invalid ECDSA key");
      const verify = crypto.createVerify(algorithm);
      for (const part of prefix) verify.update(part);
      proofs.push({ key: key2, signature, publicKey, verify });
    };
    let zipStart, key, id;
    try {
      if (version === 2) {
        const lengths = read(8, 8), keyLength = lengths.readUInt32LE(0), signatureLength = lengths.readUInt32LE(4);
        if (keyLength > 1e4 || signatureLength > 1e4) throw new Error("Invalid lengths");
        key = read(16, keyLength);
        const signature = read(16 + keyLength, signatureLength);
        zipStart = 16 + keyLength + signatureLength;
        id = idFromKey(key);
        add(key, signature, "rsa", "sha1", []);
      } else if (version === 3) {
        const length = head.readUInt32LE(8);
        if (length > 1e6) throw new Error("Header too large");
        const top = fields(read(12, length));
        const one = (rows, no) => {
          const values = rows.filter((field) => field.no === no);
          if (values.length !== 1 || !values[0].bytes) throw new Error("Ambiguous proof");
          return values[0].bytes;
        };
        const signed = one(top, 1e4), crxId = one(fields(signed), 1);
        if (crxId.length !== 16) throw new Error("Invalid id");
        id = letters(crxId);
        const signedLength = Buffer.alloc(4);
        signedLength.writeUInt32LE(signed.length);
        const prefix = [Buffer.from("CRX3 SignedData\0"), signedLength, signed];
        for (const field of top) {
          if (field.no !== 2 && field.no !== 3) continue;
          if (!field.bytes) throw new Error("Invalid proof");
          const proof = fields(field.bytes);
          add(one(proof, 1), one(proof, 2), field.no === 2 ? "rsa" : "ec", "sha256", prefix);
        }
        const matching = proofs.find((proof) => idFromKey(proof.key) === id);
        if (!matching) throw new HttpError(400, "The extension file\u2019s id does not match its key");
        key = matching.key;
        zipStart = 12 + length;
      } else throw new HttpError(400, `This extension file\u2019s format (${version}) is not supported`);
    } catch (error) {
      if (error instanceof HttpError) throw error;
      throw new HttpError(400, "The extension file has an invalid signature header");
    }
    if (zipStart >= stat.size || !proofs.length) throw new HttpError(400, "The extension file has no signed archive");
    const hash = crypto.createHash("sha256"), chunk = Buffer.alloc(64 * 1024), deadline = performance.now() + 3e4;
    for (let pos = zipStart; pos < stat.size; ) {
      if (performance.now() > deadline) throw new HttpError(400, "The extension signature verification took too long");
      const length = fs.readSync(fd, chunk, 0, Math.min(chunk.length, stat.size - pos), pos);
      if (!length) throw new HttpError(400, "The extension file changed during signature verification");
      const bytes = chunk.subarray(0, length);
      hash.update(bytes);
      for (const proof of proofs) proof.verify.update(bytes);
      pos += length;
    }
    try {
      for (const proof of proofs) if (!proof.verify.verify({ key: proof.publicKey, ...proof.publicKey.asymmetricKeyType === "rsa" ? { padding: crypto.constants.RSA_PKCS1_PADDING } : {} }, proof.signature)) throw new Error("Invalid signature");
    } catch {
      throw new HttpError(400, "The extension file\u2019s signature is invalid");
    }
    const after = fs.fstatSync(fd);
    if (after.size !== stat.size || after.mtimeMs !== stat.mtimeMs) throw new HttpError(400, "The extension file changed during signature verification");
    return { zipStart, id, key, zipSha256: hash.digest("hex"), zipBytes: stat.size - zipStart };
  } finally {
    fs.closeSync(fd);
  }
}

module.exports = { readCrx };
