import type { Launch } from "../types/types";

export interface LaunchesState {
  launches: Launch[];
  isLoading: boolean;
  error: string | null;
  selectedLaunch: Launch | null;
}

export type LaunchesAction =
  | { type: "start_request" }
  | { type: "success_request"; payload: Launch[] }
  | { type: "error_request"; payload: string }
  | { type: "open_modal"; payload: Launch }
  | { type: "close_modal" };

export function launchesReducer(
  state: LaunchesState,
  action: LaunchesAction,
): LaunchesState {
  switch (action.type) {
    case "start_request":
      return {
        ...state,
        isLoading: true,
        error: null,
        selectedLaunch: null,
      };

    case "success_request":
      return {
        launches: action.payload,
        isLoading: false,
        error: null,
        selectedLaunch: null,
      };

    case "error_request":
      return {
        ...state,
        isLoading: false,
        error: action.payload,
        selectedLaunch: null,
      };

    case "open_modal":
      return {
        ...state,
        isLoading: false,
        error: null,
        selectedLaunch: action.payload,
      };

    case "close_modal":
      return {
        ...state,
        isLoading: false,
        error: null,
        selectedLaunch: null,
      };

    default:
      return state;
  }
}
