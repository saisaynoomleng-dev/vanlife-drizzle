import { CTAprops } from '@/lib/types';
import clsx from 'clsx';
import Link from 'next/link';
import { Button } from './ui/button';

const CTA = ({ url, children, className }: CTAprops) => {
  return (
    <Button
      className={clsx('text-brand-white p-2 rounded-lg font-bold', className)}
    >
      <Link href={url}>{children}</Link>
    </Button>
  );
};

export default CTA;
