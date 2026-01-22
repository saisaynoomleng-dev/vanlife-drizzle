export type VanProps = {
  name: string;
  pricePerDay: number;
  imageURL: string;
  createdAt?: string;
  updatedAt?: string;
  body: string;
  type: 'SIMPLE' | 'RUGGED' | 'LUXURY';
};
