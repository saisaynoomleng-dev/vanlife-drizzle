import { BoundedProps } from '@/lib/types';
import clsx from 'clsx';

const Bounded = ({
  children,
  className,
  as: Comp = 'section',
}: BoundedProps) => {
  return (
    <Comp
      className={clsx(
        'min-h-screen px-3 py-5 md:px-8 lg:px-16 space-y-5 md:space-y-10',
        className,
      )}
    >
      {children}
    </Comp>
  );
};

export default Bounded;
