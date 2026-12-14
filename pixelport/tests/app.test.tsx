import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { AppRoutes } from "../src/App";

function openAt(path: string) {
  return render(<MemoryRouter initialEntries={[path]}><AppRoutes /></MemoryRouter>);
}

beforeEach(() => { cleanup(); localStorage.clear(); });

describe("PixelPort routes and gallery", () => {
  it("renders home, gallery, photo detail, and about pages", () => {
    openAt("/");
    expect(screen.getByRole("heading", { name: /Light has a way/ })).toBeInTheDocument();
    cleanup();
    openAt("/gallery");
    expect(screen.getByRole("heading", { name: /Small moments/ })).toBeInTheDocument();
    cleanup();
    openAt("/photo/quiet-ridge");
    expect(screen.getByRole("heading", { name: "The quiet ridge" })).toBeInTheDocument();
    cleanup();
    openAt("/about");
    expect(screen.getByText(/Attention is a/)).toBeInTheDocument();
  });

  it("searches and filters the collection", () => {
    openAt("/gallery");
    fireEvent.change(screen.getByRole("searchbox", { name: "Search photographs" }), { target: { value: "shore" } });
    expect(screen.getByRole("heading", { name: "Salt air, slow morning" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "The quiet ridge" })).not.toBeInTheDocument();
    fireEvent.change(screen.getByRole("searchbox", { name: "Search photographs" }), { target: { value: "" } });
    fireEvent.change(screen.getByRole("combobox", { name: "Filter by collection" }), { target: { value: "Coast" } });
    expect(screen.getByText("1 photograph")).toBeInTheDocument();
  });

  it("creates, updates, and deletes a portfolio photo", () => {
    openAt("/gallery");
    fireEvent.click(screen.getByText(/Add a photograph/));
    const form = screen.getByRole("button", { name: "Add to collection" }).closest("form") as HTMLFormElement;
    fireEvent.change(within(form).getByLabelText("Title"), { target: { value: "A new frame" } });
    fireEvent.change(within(form).getByLabelText("Location"), { target: { value: "Harbor Lane" } });
    fireEvent.change(within(form).getByLabelText("Year"), { target: { value: "2026" } });
    fireEvent.change(within(form).getByLabelText("Description"), { target: { value: "The first light" } });
    fireEvent.click(screen.getByRole("button", { name: "Add to collection" }));
    expect(screen.getByRole("heading", { name: "A new frame" })).toBeInTheDocument();
    const card = screen.getByRole("heading", { name: "A new frame" }).closest(".managed-photo") as HTMLElement;
    fireEvent.click(within(card).getByRole("button", { name: "Edit details" }));
    const editForm = within(card).getByRole("button", { name: "Save changes" }).closest("form") as HTMLFormElement;
    fireEvent.change(within(editForm).getByLabelText("Title"), { target: { value: "A framed morning" } });
    fireEvent.click(within(editForm).getByRole("button", { name: "Save changes" }));
    expect(screen.getByRole("heading", { name: "A framed morning" })).toBeInTheDocument();
    const updatedCard = screen.getByRole("heading", { name: "A framed morning" }).closest(".managed-photo") as HTMLElement;
    fireEvent.click(within(updatedCard).getByRole("button", { name: "Delete A framed morning" }));
    expect(screen.queryByRole("heading", { name: "A framed morning" })).not.toBeInTheDocument();
  });
});
