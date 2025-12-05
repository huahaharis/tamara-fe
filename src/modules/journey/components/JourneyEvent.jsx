import { Fragment } from "react";

export const JourneyEvent = ({ ...props }) => {
  return (
    <button {...props} className="relative flex-shrink-0">
      {props.children}
    </button>
  );
};

JourneyEvent.FinishedEvent = () => {
  return (
    <img
      alt="finished"
      className="w-20 aspect-square object-cover"
      src="/assets/images/journeys/badges/finished.svg"
    />
  );
};

JourneyEvent.ClaimableEvent = () => {
  return (
    <Fragment>
      <img
        alt="finished"
        className="w-20 aspect-square object-cover"
        src="/assets/images/journeys/badges/finished.svg"
      />
      <img
        alt="claimable-reward"
        className="absolute -right-4 -top-8 w-14 object-cover"
        src="/assets/images/journeys/badges/claimable-reward.svg"
      />
    </Fragment>
  );
};

JourneyEvent.FailedEvent = () => {
  return (
    <img
      alt="failed"
      className="w-20 aspect-square object-cover"
      src="/assets/images/journeys/badges/failed.svg"
    />
  );
};

JourneyEvent.OnGoingEvent = () => {
  return (
    <img
      alt="on-going"
      className="w-20 aspect-square object-cover"
      src="/assets/images/journeys/badges/on-going.svg"
    />
  );
};

JourneyEvent.LockedEvent = () => {
  return (
    <img
      alt="locked"
      className="w-20 aspect-square object-cover"
      src="/assets/images/journeys/badges/locked.svg"
    />
  );
};

JourneyEvent.UpComingEvent = () => {
  return (
    <img
      alt="up-coming"
      className="w-20 aspect-square object-cover"
      src="/assets/images/journeys/badges/up-coming.svg"
    />
  );
};
