import { describe, expect, it } from "vitest";

import { isAuthenticated } from "./auth.js";

// Armazenamento falso em memória, com a mesma interface mínima do
// localStorage (getItem), usado só para testar a guarda de rota.
function createFakeStorage(token) {
  return {
    getItem: (key) => (key === "token" ? token : null),
  };
}

describe("isAuthenticated", () => {
  it("libera a rota quando há um token salvo", () => {
    expect(isAuthenticated(createFakeStorage("jwt-token-123"))).toBe(true);
  });

  it("bloqueia a rota quando não há token salvo", () => {
    expect(isAuthenticated(createFakeStorage(null))).toBe(false);
  });

  it("bloqueia a rota quando o token salvo está vazio", () => {
    expect(isAuthenticated(createFakeStorage(""))).toBe(false);
  });
});
