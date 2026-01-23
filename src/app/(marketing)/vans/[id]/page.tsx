import BackTo from '@/components/BackTo';
import Bounded from '@/components/Bounded';
import CTA from '@/components/CTA';
import VanType from '@/components/VanType';
import db from '@/db/index';
import { VanTable } from '@/db/schema';
import { formatCurrency } from '@/lib/formatter';
import { eq } from 'drizzle-orm';
import Image from 'next/image';
import { notFound } from 'next/navigation';

const VanDetailPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const van = await db.query.VanTable.findFirst({
    where: eq(VanTable.id, id),
  });

  if (!van) notFound();

  return (
    <Bounded>
      <BackTo>Back to All Vans</BackTo>

      <div>
        <Image
          src={van.imageURL}
          alt=""
          width={600}
          height={600}
          className="w-full rounded-sm"
        />
      </div>

      <VanType type={van.type} className="w-fit">
        {van.type}
      </VanType>

      <h3 className="font-semibold text-fs-500">{van.name}</h3>

      <p>
        <span className="font-semibold">{formatCurrency(van.pricePerDay)}</span>
        <span>/day</span>
      </p>

      <p>{van.body}</p>

      <CTA url="/rent-van" className="w-full">
        Rent this Van
      </CTA>
    </Bounded>
  );
};

export default VanDetailPage;
