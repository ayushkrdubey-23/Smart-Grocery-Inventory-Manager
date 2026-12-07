import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Login from "../../src/pages/auth/Login";
import Register from "../../src/pages/auth/Register";
import AuthContext from "../../src/context/AuthContext";

const mockAuth = {
  user: { name: "Test", email: "test@example.com" },
  login: () => Promise.resolve(),
  register: () => Promise.resolve(),
  logout: () => Promise.resolve(),
  loading: false,
};

describe("Auth pages", () => {
  it("renders login page", () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={mockAuth}>
          <Login />
        </AuthContext.Provider>
      </MemoryRouter>
    );
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();
  });

  it("renders register page", () => {
    render(
      <MemoryRouter>
        <AuthContext.Provider value={mockAuth}>
          <Register />
        </AuthContext.Provider>
      </MemoryRouter>
    );
    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Confirm Password/i)).toBeInTheDocument();
  });
});
