export const JourneyHeader = () => {
  return (
    <header className="relative w-full h-[200px] flex-shrink-0">
      <div className="relative z-[1] w-full h-full flex items-center justify-between py-[80px] px-[50px]">
        <h1 className="text-white text-[40px] font-semibold">My Journey</h1>
        <img
          alt="trophy"
          className="w-[120px] object-cover"
          src="/assets/images/trophy.png"
        />
      </div>
      <img
        alt="header-background"
        className="absolute left-0 top-0 w-full h-full object-cover"
        src="/assets/images/journeys/header-background.png"
      />
    </header>
  );
};
