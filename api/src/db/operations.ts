import {
  validTable,
  validTableField,
  type Schema,
  type TableName,
} from "./schema";

export const db = {
  list,
  get,
  insert,
  update,
};

async function list<T extends TableName>(db: D1Database, table: T) {
  const { results } = await db
    .prepare(`SELECT * FROM ${validTable(table)};`)
    .all<Schema[T]>();
  return results;
}

async function get<T extends TableName>(db: D1Database, table: T, id: string) {
  const result = await db
    .prepare(`SELECT * FROM ${validTable(table)} WHERE id = ?;`)
    .bind(id)
    .first<Schema[T]>();
  return result;
}

async function insert<T extends TableName>(
  db: D1Database,
  table: T,
  data: Schema[T]
) {
  const { keys, values } = Object.entries(data).reduce(
    (acc, [key, value]) => {
      acc.keys.push(validTableField(table, key));
      acc.values.push(value);
      return acc;
    },
    { keys: [] as string[], values: [] as unknown[] }
  );

  const placeholders = keys.map(() => "?");

  const result = await db
    .prepare(
      `INSERT INTO ${validTable(table)} (${keys.join(
        ", "
      )}) VALUES (${placeholders.join(", ")}) RETURNING *;`
    )
    .bind(...values)
    .first<Schema[T]>();

  return result!;
}

async function update<T extends TableName>(
  db: D1Database,
  table: T,
  id: string,
  updates: Partial<Schema[T]>
) {
  const { keys, values } = Object.entries(updates).reduce(
    (acc, [key, value]) => {
      acc.keys.push(validTableField(table, key));
      acc.values.push(value);
      return acc;
    },
    { keys: [] as string[], values: [] as unknown[] }
  );

  const expressions = keys.map((key) => `${key} = ?`);

  const result = await db
    .prepare(
      `UPDATE SET ${validTable(table)} ${expressions.join(
        ", "
      )} WHERE id = ? RETURNING *;`
    )
    .bind(...values, id)
    .first<Schema[T]>();

  return result!;
}
