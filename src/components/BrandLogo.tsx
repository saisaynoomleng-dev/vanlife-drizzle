import Image from 'next/image';

const BrandLogo = () => {
  return (
    <div>
      <Image src="/logo.png" alt="" width={100} height={100} />
    </div>
  );
};

export default BrandLogo;
