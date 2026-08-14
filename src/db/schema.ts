import { mysqlTable, varchar, int, timestamp } from 'drizzle-orm/mysql-core';

export const usersTable = mysqlTable('player', {
    id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => crypto.randomUUID()),
    name: varchar('name', { length: 255 }).notNull(),
    age: int('age'),
    createdAt: timestamp('created_at').defaultNow(),
});

