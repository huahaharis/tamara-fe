import { useCallback, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export const useJourneyPath = () => {
  const params = useParams();

  const navigate = useNavigate();

  /**
   * Which user are we currently entering in.
   * @type {"enabler" | "developer"}
   */
  const [currentPath, setCurrentPath] = useState(params.enablerOrDeveloper);

  /**
   * Change the route (or performing navigation) on the journey page.
   * @param {"enabler" | "developer"} path - The search params value for path query.
   */
  function changePathTo(path) {
    if (path === "developer") navigateToDeveloper();
    else navigateToEnabler();
  }

  const navigateToEnabler = useCallback(() => {
    setCurrentPath("enabler");
    navigate(
      { pathname: "/talent/enabler/journey" },
      { preventScrollReset: true }
    );
  }, [navigate]);

  const navigateToDeveloper = useCallback(() => {
    setCurrentPath("developer");
    navigate(
      { pathname: "/talent/developer/journey" },
      { preventScrollReset: true }
    );
  }, [navigate]);

  return {
    currentPath,
    isEnabler: currentPath === "enabler",
    isDeveloper: currentPath === "developer",
    changePathTo,
  };
};
