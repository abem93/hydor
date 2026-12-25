declare const partitionBrand: unique symbol;
export interface FilterPartition {readonly [partitionBrand]: true}
const partitions = new WeakSet<object>();
/** Process-local identity: it is never serialized or accepted from an application route. */
export function createFilterPartition(): FilterPartition {
  const value = Object.freeze(Object.create(null)) as FilterPartition;partitions.add(value);return value;
}
export function isFilterPartition(value: unknown): value is FilterPartition {
  return typeof value === 'object' && value !== null && partitions.has(value);
}
