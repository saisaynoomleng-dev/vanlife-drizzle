import db from './index';
import { VanTable } from './schema';
import { vans } from '@/data/vans';

export default async function main() {
  // seed vans data
  await db
    .insert(VanTable)
    .values(
      vans.map((van) => ({
        name: van.name,
        pricePerDay: van.pricePerDay,
        type: van.type,
        imageURL: van.imageURL,
        body: van.body,
      })),
    )
    .onConflictDoNothing({ target: VanTable.name });
}

main();
