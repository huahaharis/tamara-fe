export const JourneyInformation = ({ title }) => {
  return (
    <section className="w-full h-auto flex items-center justify-between border-b border-[#DDD] px-[50px] py-5">
      <p className="text-secondary text-lg font-semibold">{title}</p>
      <div className="flex items-center gap-4">
        <img
          alt="coin"
          className="w-8 h-8 object-cover"
          src="/assets/images/coin.svg"
        />
        <p className="text-[#FE9923] text-base font-bold">100 Coin</p>
      </div>
    </section>
  );
};
