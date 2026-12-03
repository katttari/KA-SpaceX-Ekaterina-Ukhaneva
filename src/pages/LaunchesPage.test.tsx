import { render, screen, within } from "@testing-library/react";
import { describe, afterEach, vi, it, expect, beforeEach } from "vitest";
import userEvent from "@testing-library/user-event";
import { MantineProvider } from "@mantine/core";
import { LaunchesPage } from "./LaunchesPage";

const LaunchesAPI = {
  launches: [
    {
      flight_number: 2,
      mission_name: "Razak",
      links: {
        mission_patch_small: "Razak///",
        mission_patch: "Razak///",
      },
      rocket: {
        rocket_name: "Falcon 10",
      },
      details:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit excepturi possimus distinctio suscipit",
    },
  ],
};

const openModalForLaunch = async (
  name: string,
  user: ReturnType<typeof userEvent.setup>,
) => {
  const launchTitle = await screen.findByText(name);
  const cardOfLaunch = launchTitle.closest<HTMLElement>(".mantine-Card-root");

  if (!cardOfLaunch) throw new Error("Card not found");

  const seeMoreButton = within(cardOfLaunch).getByRole("button", {
    name: /see-more/i,
  });

  await user.click(seeMoreButton);
  const modal = screen.getByLabelText(/launch-modal/i);
  return modal;
};

vi.mock("../utils/getAllLaunches", () => ({
  getAllLaunches: vi.fn(() => Promise.resolve(LaunchesAPI)),
}));

// LaunchesPage
describe("LaunchesPage", () => {
  let modalRoot: HTMLDivElement;

  beforeEach(() => {
    modalRoot = document.createElement("div");
    modalRoot.id = "modal-root";
    document.body.appendChild(modalRoot);
  });

  afterEach(() => {
    vi.clearAllMocks();
    modalRoot.remove();
  });

  it("before the list is loaded, a loading state appears", async () => {
    render(
      <MantineProvider>
        <LaunchesPage />
      </MantineProvider>,
    );

    const loading = screen.getByText("Loading...");
    expect(loading).toBeInTheDocument();

    expect(await screen.findByText("Razak")).toBeInTheDocument();
    expect(loading).not.toBeInTheDocument();
  });

  it("a modal window of a specific launch should open when the “See more” button is clicked", async () => {
    const user = userEvent.setup();

    render(
      <MantineProvider>
        <LaunchesPage />
      </MantineProvider>,
    );

    const modal = await openModalForLaunch("Razak", user);
    const modalDetails = await screen.findByText(
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit excepturi possimus distinctio suscipit",
    );

    expect(modal).toBeInTheDocument();
    expect(modalDetails).toBeInTheDocument();
  });

  it("closing a modal window when clicking the cross-button", async () => {
    const user = userEvent.setup();

    render(
      <MantineProvider>
        <LaunchesPage />
      </MantineProvider>,
    );

    const modal = await openModalForLaunch("Razak", user);
    const closeButton = within(modal).getByRole("button", {
      name: /close-modal/i,
    });

    await user.click(closeButton);

    expect(modal).not.toBeInTheDocument();
  });

  it("when you click on the area of the modal window (not the cross), it does not close", async () => {
    const user = userEvent.setup();

    render(
      <MantineProvider>
        <LaunchesPage />
      </MantineProvider>,
    );

    const modal = await openModalForLaunch("Razak", user);
    const modalDetails = await screen.findByText(
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit excepturi possimus distinctio suscipit",
    );

    await user.click(modalDetails);

    expect(modal).toBeInTheDocument();
  });
});
