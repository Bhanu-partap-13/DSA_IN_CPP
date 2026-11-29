import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { Separator } from "../components/ui/separator";

describe("UI primitives", () => {
  it("renders JSX-based primitives without relying on a global React variable", () => {
    render(
      <div>
        <Badge>Arrays</Badge>
        <Progress value={42} />
        <Separator decorative={false} />
      </div>
    );

    expect(screen.getByText("Arrays")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "42");
    expect(screen.getByRole("separator")).toBeInTheDocument();
  });
});
