import Bounded from '@/components/Bounded';
import VanCard from '@/components/VanCard';
import db from '@/db/index';

const VanPage = async () => {
  const vans = await db.query.VanTable.findMany({});
  return (
    <Bounded>
      <div className="flex flex-col gap-y-5">
        <h2 className="font-bold text-fs-500">Explore our van options</h2>
      </div>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
        {vans.map((van) => (
          <VanCard key={van.id} {...van} />
        ))}
      </div>
    </Bounded>
  );
};

export default VanPage;
