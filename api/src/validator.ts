export interface Validator<T> {
  validate: (value: unknown) => T;
}

export type ValidatedFields<T extends Record<string, Validator<unknown>>> = {
  [Key in keyof T]: T[Key] extends Validator<infer R> ? R : never;
};

export function obj<T extends Record<string, Validator<unknown>>>(fields: T) {
  return {
    validate(value: unknown) {
      if (typeof value !== "object" || Array.isArray(value)) {
        throw new Error("Expected object");
      }

      const objectValue = value as Record<string, unknown>;

      for (const [key, validator] of Object.entries(fields)) {
        validator.validate(objectValue[key]);
      }

      return objectValue as ValidatedFields<T>;
    },
    opt() {
      return opt(this);
    },
  };
}

export function arr<T>(itemValidator: Validator<T>) {
  return {
    validate(value: unknown) {
      if (typeof value !== "object" || !Array.isArray(value)) {
        throw new Error("Expected array");
      }

      const arrayValue = value as unknown[];

      for (const item in arrayValue) {
        itemValidator.validate(item);
      }

      return arrayValue as T[];
    },
    opt() {
      return opt(this);
    },
  };
}

export function str() {
  return {
    validate(value: unknown) {
      if (typeof value !== "string") {
        throw new Error("Expected string");
      }

      return value as string;
    },
    opt() {
      return opt(this);
    },
  };
}

export function opt<T>(validator: Validator<T>) {
  return {
    validate(value: unknown) {
      if (value === undefined) return value;
      return validator.validate(value);
    },
  };
}
