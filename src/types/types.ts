import type { ActionDispatch, Key, ReactNode } from "react";
import type { LaunchesState, LaunchesAction } from "../utils/launchesReducer";

export interface GlobalLaunchesData {
  launches: Launch[];
}

export interface Launch {
  flight_number: Key | null | undefined;
  mission_name: string;
  links?: {
    mission_patch_small?: string | null;
    mission_patch?: string | null;
  } | null;
  rocket?: {
    rocket_name?: string | null;
  } | null;
  details?: string | null;
}

export interface LaunchesListProps {
  state: LaunchesState;
  dispatch: ActionDispatch<[action: LaunchesAction]>;
}

export interface LaunchCardProps {
  imgSrc: string | null | undefined;
  name: string;
  rocketName: string | null | undefined;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export interface LaunchModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export interface LaunchModalCardProps {
  imgSrc: string | null | undefined;
  name: string;
  rocketName: string | null | undefined;
  details: string | null | undefined;
}
