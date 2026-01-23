import db from './index';
import { UserTable } from './schema';

export async function createUser(data: typeof UserTable.$inferInsert) {
  return db.insert(UserTable).values(data).onConflictDoNothing({
    target: UserTable.clerkUserId,
  });
}
