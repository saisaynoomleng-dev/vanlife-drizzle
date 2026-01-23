export type VanProps = {
  name: string;
  pricePerDay: number;
  imageURL: string;
  createdAt?: string;
  updatedAt?: string;
  body: string;
  type: 'SIMPLE' | 'RUGGED' | 'LUXURY';
};

export type BoundedProps = {
  children?: React.ReactNode;
  className?: string;
  as?: React.ElementType;
};

export type CTAprops = {
  className?: string;
  children: React.ReactNode;
  url: string;
};
