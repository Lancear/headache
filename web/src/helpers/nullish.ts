export type nullish = null | undefined;

export function isNullish<T>(value: T | nullish): value is nullish {
  return value === null || value === undefined;
}

export function notNullish<T>(value: T | nullish): value is T {
  return !isNullish(value);
}
