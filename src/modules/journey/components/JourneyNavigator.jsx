import { useCallback, useEffect } from "react";

import { EventCardModal } from "../submodules/events/components/EventCardModal";
import { JourneyEvent } from "./JourneyEvent";
import { useJourneyNavigator } from "../hooks/useJourneyNavigator";
import { useLocation } from "react-router-dom";

export const JourneyNavigator = ({ events }) => {
  const location = useLocation();

  const { navigator, slideNavigatorTo } = useJourneyNavigator();

  const getEventType = useCallback((status) => {
    switch (status) {
      case "FINISHED-EVENT":
      case "FINISHED":
        return <JourneyEvent.FinishedEvent />;
      case "CLAIMABLE":
        return <JourneyEvent.ClaimableEvent />;
      case "FAILED":
        return <JourneyEvent.FailedEvent />;
      case "ON-GOING":
      case "ON_GOING":
        return <JourneyEvent.OnGoingEvent />;
      case "LOCKED":
        return <JourneyEvent.LockedEvent />;
      case "UP-COMING":
      case "UP_COMING":
        return <JourneyEvent.UpComingEvent />;
      default:
        throw new Error("No event status declared!");
    }
  }, []);

  useEffect(() => {
    slideNavigatorTo(0);
  }, [location.search, slideNavigatorTo]);

  return (
    <div
      ref={navigator}
      className="relative z-[1] w-full h-full flex flex-nowrap items-center gap-20 whitespace-nowrap overflow-x-auto px-[50px]"
    >
      {events.map((event, key) => (
        <EventCardModal key={`${key}-${event.id}`} eventId={event.id}>
          {(showModal) => (
            <JourneyEvent onClick={showModal}>
              {getEventType(event.status)}
            </JourneyEvent>
          )}
        </EventCardModal>
      ))}
    </div>
  );
};
