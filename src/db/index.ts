import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import 'dotenv/config';
import * as schema from '@/db/schema';
import { env } from '@/data/env/server';

const sql = neon(env.DATABASE_URL);
const db = drizzle(sql, { schema, logger: true });

export default db;
