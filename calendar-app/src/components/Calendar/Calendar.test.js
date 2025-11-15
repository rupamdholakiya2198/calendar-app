import { render, screen } from "@testing-library/react";
import Calendar from "./Calendar";

test("renders month and year", () => {
  render(<Calendar date={new Date("2022-10-03")} />);
  expect(screen.getByText("October 2022")).toBeInTheDocument();
});

test("highlights selected date", () => {
  render(<Calendar date={new Date("2022-10-03")} />);
  const selected = screen.getByText("3");
  expect(selected).toHaveClass("active");
});

test("renders day labels", () => {
  render(<Calendar date={new Date("2022-10-03")} />);
  expect(screen.getByText("Mo")).toBeInTheDocument();
  expect(screen.getByText("Su")).toBeInTheDocument();
});
