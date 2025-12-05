import { Fragment } from "react";

export const JourneyPathSwitcher = ({ children, onClick }) => {
  return (
    <button
      className="absolute z-[1] bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-[5px]"
      onClick={onClick}
    >
      {children}
    </button>
  );
};

JourneyPathSwitcher.AutomationEnabler = () => {
  return (
    <Fragment>
      <img
        alt="arrow-right"
        className="w-[60px] aspect-square object-cover rotate-180"
        src="/assets/icons/arrow-right.svg"
      />
      <span className="text-secondary text-lg font-semibold">
        Automation Enabler
      </span>
    </Fragment>
  )
}

JourneyPathSwitcher.RPADeveloper = () => {
  return (
    <Fragment>
      <img
        alt="arrow-right"
        className="w-[60px] aspect-square object-cover"
        src="/assets/icons/arrow-right.svg"
      />
      <span className="text-secondary text-lg font-semibold">
        RPA Developer
      </span>
    </Fragment>
  )
}
