import { type ActionDispatch } from "react";
import {
  type LaunchesAction,
  type LaunchesState,
} from "../utils/launchesReducer";
import { LaunchCard } from "./LaunchCard";
import { SimpleGrid, Stack, Text, Title } from "@mantine/core";

export interface LaunchesListProps {
  state: LaunchesState;
  dispatch: ActionDispatch<[action: LaunchesAction]>;
}

export const LaunchesList = ({ state, dispatch }: LaunchesListProps) => {
  if (state.isLoading) {
    return (
      <Text c="gray.6" fz={25}>
        Loading...
      </Text>
    );
  }

  if (state.error) {
    return (
      <Text c="red.9" fz={25}>
        {state.error}
      </Text>
    );
  }

  return (
    <Stack justify="center" gap={30}>
      <Title order={1}>SpaceX Launches 2020</Title>
      <SimpleGrid
        cols={{ base: 1, sm: 3 }}
        spacing={{
          base: "xs",
          sm: "md",
        }}
        verticalSpacing={{
          base: "xs",
          sm: "md",
        }}
      >
        {state.launches.map((launch) => (
          <LaunchCard
            key={launch.flight_number}
            imgSrc={launch.links?.mission_patch_small}
            name={launch.mission_name}
            rocketName={launch.rocket?.rocket_name}
            onClick={(e) => {
              e.stopPropagation();
              dispatch({ type: "open_modal", payload: launch });
            }}
          />
        ))}
      </SimpleGrid>
    </Stack>
  );
};
