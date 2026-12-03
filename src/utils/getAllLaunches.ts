import ky from "ky";
import type { GlobalLaunchesData } from "../types/types";

export const getAllLaunches = async () => {
  return await ky
    .get("https://kata-spacex.onrender.com/api/launches")
    .json<GlobalLaunchesData>();
};
