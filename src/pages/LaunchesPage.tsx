import { Container } from "@mantine/core";
import { LaunchesList } from "../components/LaunchesList";
import { useReducer, useEffect } from "react";
import { getAllLaunches } from "../utils/getAllLaunches";
import { launchesReducer, type LaunchesState } from "../utils/launchesReducer";
import { LaunchModal, LaunchModalCard } from "../components/modal";

const initialState: LaunchesState = {
  launches: [],
  isLoading: true,
  error: null,
  selectedLaunch: null,
};

export const LaunchesPage = () => {
  const [state, dispatch] = useReducer(launchesReducer, initialState);

  useEffect(() => {
    let isCancelled = false;

    const getLaunchesData = async () => {
      dispatch({
        type: "start_request",
      });

      try {
        const data = await getAllLaunches();

        if (!isCancelled) {
          dispatch({
            type: "success_request",
            payload: data.launches,
          });
        }
      } catch (error) {
        if (!isCancelled) {
          dispatch({
            type: "error_request",
            payload:
              error instanceof Error
                ? error.message
                : "Произошла неизвестная ошибка",
          });
        }
      }
    };
    getLaunchesData();

    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!state.selectedLaunch) return;

    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [state.selectedLaunch]);

  return (
    <Container w="100%" mx="auto" px={50} py={20} size="md" pos="relative">
      <LaunchesList state={state} dispatch={dispatch} />

      {state.selectedLaunch && (
        <LaunchModal
          title={state.selectedLaunch.mission_name}
          onClose={() => dispatch({ type: "close_modal" })}
        >
          <LaunchModalCard
            imgSrc={state.selectedLaunch.links?.mission_patch}
            name={state.selectedLaunch.mission_name}
            rocketName={state.selectedLaunch.rocket?.rocket_name}
            details={state.selectedLaunch.details}
          />
        </LaunchModal>
      )}
    </Container>
  );
};
