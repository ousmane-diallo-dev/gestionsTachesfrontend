import { render, screen, fireEvent } from "@testing-library/react";
import UsersPage from "../pages/UsersPage";
import { AppProvider } from "../context/AppContext";

test("ajoute un utilisateur", () => {
  render(
    <AppProvider>
      <UsersPage />
    </AppProvider>
  );

  fireEvent.change(screen.getByPlaceholderText("Nom"), { target: { value: "Alice" } });
  fireEvent.change(screen.getByPlaceholderText("Email"), { target: { value: "alice@test.com" } });
  fireEvent.click(screen.getByText("Ajouter"));

  expect(screen.getByText(/Alice/)).toBeInTheDocument();
});
