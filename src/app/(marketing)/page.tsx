import Bounded from '@/components/Bounded';
import CTA from '@/components/CTA';

const HomePage = () => {
  return (
    <Bounded className="flex flex-col justify-center items-center home-hero-bg text-brand-white">
      <h1 className="text-fs-700 font-bold">
        You got the Travel Plans, we got the travel vans.
      </h1>
      <p>
        Add adventure to your life by joining the #vanlife movement. Rent the
        perfect van to make your perfect road trip.
      </p>

      <CTA url="/vans" className="bg-brand-orange-400  min-w-full">
        Find your van
      </CTA>
    </Bounded>
  );
};

export default HomePage;
