import db from './index';
import { UserTable, VanTable } from './schema';
import { vans } from '@/data/vans';

export default async function main() {
  await db.delete(UserTable);
  // seed vans data
  await db.insert(VanTable).values(
    vans.map((van) => ({
      name: van.name,
      pricePerDay: van.pricePerDay,
      type: van.type,
      imageURL: van.imageURL,
      body: van.body,
    })),
  );
}

main();
