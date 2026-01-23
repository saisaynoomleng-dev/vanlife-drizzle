import { formatCurrency } from '@/lib/formatter';
import { VanCardProps } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';
import VanType from './VanType';

const VanCard = ({ className, ...props }: VanCardProps) => {
  const { id, name, imageURL, pricePerDay, type } = props;
  return (
    <Link
      href={`/vans/${id}`}
      className="flex flex-col gap-y-5 shadow-sm rounded-lg p-3 group"
    >
      <div className="overflow-hidden">
        <Image
          src={imageURL}
          alt=""
          width={300}
          height={300}
          className="rounded-sm group-hover:scale-[1.01] transition-all duration-200"
        />
      </div>

      <div className="flex flex-col gap-y-1">
        <div className="flex justify-between">
          <p className="font-seimbold font-semibold">{name}</p>
          <p className="flex flex-col items-end">
            <span className="font-semibold">{formatCurrency(pricePerDay)}</span>
            /day
          </p>
        </div>
        <VanType type={type} className="self-start">
          {type}
        </VanType>
      </div>
    </Link>
  );
};

export default VanCard;
