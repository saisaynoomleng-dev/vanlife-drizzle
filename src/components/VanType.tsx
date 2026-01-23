import { VanTypeProps } from '@/lib/types';
import clsx from 'clsx';

const bgColors = {
  SIMPLE: '#e17654',
  RUGGED: '#115e59',
  LUXURY: '#161616',
};
const VanType = ({ type, children, className }: VanTypeProps) => {
  return (
    <div
      style={{ backgroundColor: bgColors[type] }}
      className={clsx(
        'font-semibold text-brand-white rounded-sm px-2',
        className,
      )}
    >
      {children}
    </div>
  );
};

export default VanType;
