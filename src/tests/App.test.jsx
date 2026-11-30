import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";

test("renders the starter projects", () => {
  render(<App />);
  expect(screen.getByText("Project 1")).toBeInTheDocument();
  expect(screen.getByText("Project 3")).toBeInTheDocument();
});

test("adds a new project from the form", async () => {
  render(<App />);
  await userEvent.type(screen.getByLabelText(/title/i), "My New Project");
  await userEvent.type(screen.getByLabelText(/description/i), "Cool stuff");
  await userEvent.click(screen.getByRole("button", { name: /add/i }));
  expect(screen.getByText("My New Project")).toBeInTheDocument();
});

test("search filters the project list", async () => {
  render(<App />);
  await userEvent.type(screen.getByPlaceholderText(/search projects/i), "Project 2");
  expect(screen.getByText("Project 2")).toBeInTheDocument();
  expect(screen.queryByText("Project 1")).not.toBeInTheDocument();
});