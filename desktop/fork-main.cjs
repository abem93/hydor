// Separate fork entry point; the installed Hydor bundle is never loaded or changed.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { app } = require('electron');
const configPath = process.env.HYDOR_FORK_CONFIG;
if (!configPath) throw new Error('HYDOR_FORK_CONFIG must name the launcher configuration');
const c = JSON.parse(fs.readFileSync(configPath, 'utf8'));
for (const key of ['profile', 'dataDir', 'webDist']) {
  if (typeof c[key] !== 'string' || !path.isAbsolute(c[key])) throw new Error(`Invalid ${key}`);
}
const root = path.resolve(__dirname, '..');
if (require(path.join(root, 'package.json')).version !== c.version) throw new Error('Fork backend version mismatch');
if (!fs.existsSync(path.join(c.webDist, 'index.html'))) throw new Error('External frontend is missing');
app.setName('Hydor Fork');
app.setPath('userData', c.profile);
process.env.HYDOR_DESKTOP_SERVER_ENTRY = path.join(root, 'dist/server/index.js');
process.env.HYDOR_FORK_DATA_DIR = c.dataDir;
process.env.HYDOR_FORK_WEB_DIST = c.webDist;
process.env.HYDOR_DESKTOP_NO_COMMAND = '1';
if (c.port) process.env.PORT = String(c.port);
if (c.previewPort) process.env.PREVIEW_PORT = String(c.previewPort);
if (c.appsPort) process.env.APPS_PORT = String(c.appsPort);
require('./main.cjs');
