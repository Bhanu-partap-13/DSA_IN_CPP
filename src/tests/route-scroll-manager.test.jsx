import React from "react";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import RouteScrollManager from "../components/layout/RouteScrollManager";

describe("RouteScrollManager", () => {
  beforeEach(() => {
    window.scrollTo = vi.fn();
  });

  it("starts a route at the top of the page", () => {
    render(
      <MemoryRouter initialEntries={["/day/01"]}>
        <RouteScrollManager />
      </MemoryRouter>
    );

    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, left: 0 });
  });
});
