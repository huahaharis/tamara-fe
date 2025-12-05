import { Spin } from "antd";
import { Fragment } from "react";

import { JourneyHeader } from "../components/JourneyHeader";
import { JourneyInformation } from "../components/JourneyInformation";
import { JourneyLinePath } from "../components/JourneyLinePath";
import { JourneyNavigator } from "../components/JourneyNavigator";
import { JourneyPathSwitcher } from "../components/JourneyPathSwitcher";
import { useJourneyEvents } from "../hooks/useJourneyEvents";
import { useJourneyPath } from "../hooks/useJourneyPath";

export const JourneyPage = () => {
  const { currentPath, isEnabler, isDeveloper, changePathTo } =
    useJourneyPath();

  const {
    query: { isError, isFetching, data },
  } = useJourneyEvents(currentPath);

  return (
    <section className="w-full h-full flex flex-col overflow-hidden">
      <JourneyHeader />
      <JourneyInformation
        title={isEnabler ? "Automation Enabler" : "RPA Developer"}
      />
      <section className="relative w-full flex-1">
        {isError ? (
          <div className="w-full h-full flex items-center justify-center">
            An error occured
          </div>
        ) : (
          <Fragment>
            {!isFetching && (
              <Fragment>
                {!isDeveloper && (
                  <JourneyPathSwitcher
                    onClick={() => changePathTo("developer")}
                  >
                    <JourneyPathSwitcher.RPADeveloper />
                  </JourneyPathSwitcher>
                )}
                <JourneyLinePath />
                {!isEnabler && (
                  <JourneyPathSwitcher
                    onClick={() => changePathTo("enabler")}
                  >
                    <JourneyPathSwitcher.AutomationEnabler />
                  </JourneyPathSwitcher>
                )}
              </Fragment>
            )}
            <div className="relative z-[0] w-full h-full flex items-center">
              {isFetching ? (
                <div className="w-full flex justify-center">
                  <Spin size="large" />
                </div>
              ) : (
                <JourneyNavigator events={data} />
              )}
            </div>
          </Fragment>
        )}
      </section>
    </section>
  );
};
