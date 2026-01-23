import { eq } from 'drizzle-orm';
import db from '.';
import { UserTable } from './schema';

export default async function deleteUser(clerkUserId: string) {
  return db.batch([
    db.delete(UserTable).where(eq(UserTable.clerkUserId, clerkUserId)),
  ]);
}
