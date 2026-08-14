import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as schema from './schema';

const globalForDb = globalThis as unknown as {
    conn: mysql.Pool | undefined;
};

const poolConnection =
    globalForDb.conn ??
    mysql.createPool({
        uri: process.env.DATABASE_URL,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
    });

if (process.env.NODE_ENV !== 'production') {
    globalForDb.conn = poolConnection;
}

export const db = drizzle(poolConnection, { schema, mode: 'default' });



// import { drizzle } from 'drizzle-orm/mysql2';
// import mysql from 'mysql2/promise';

// const poolConnection = mysql.createPool({
//     host: process.env.DATABASE_HOST,
//     user: process.env.DATABASE_USER,
//     password: process.env.DATABASE_PASSWORD,
//     database: process.env.DATABASE_NAME,
// });

// export const db = drizzle(poolConnection);