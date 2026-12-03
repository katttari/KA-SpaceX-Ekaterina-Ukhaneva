import { render, screen } from "@testing-library/react";
import { describe, afterEach, vi, it, expect } from "vitest";
import { LaunchCard } from "./LaunchCard";
import userEvent from "@testing-library/user-event";
import { MantineProvider } from "@mantine/core";

// LaunchCard
describe("LaunchCard", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("the See more button triggers an onClick event", async () => {
    const dispatch = vi.fn();
    const user = userEvent.setup();

    render(
      <MantineProvider>
        <LaunchCard
          imgSrc={"RatSat///"}
          name={"RatSat"}
          rocketName={"Falcon 1"}
          onClick={dispatch}
        />
      </MantineProvider>,
    );

    const seeMoreButton = screen.getByRole("button", {
      name: /see-more/i,
    });

    await user.click(seeMoreButton);

    expect(dispatch).toHaveBeenCalledTimes(1);
  });
});
