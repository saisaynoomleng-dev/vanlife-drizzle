import clsx from 'clsx';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';

const BackTo = ({
  className,
  children,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <Link
      href="/vans"
      className={clsx('flex gap-x-3 items-center group', className)}
    >
      <FaArrowLeft className="size-3 group-hover:-translate-x-1 duration-200 transition-all" />
      <span className="group-hover:translate-x-1 group-hover:underline underline-offset-2 duration-200 transition-all">
        {children}
      </span>
    </Link>
  );
};

export default BackTo;
