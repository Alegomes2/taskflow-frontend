// Guarda de rota extraída de src/routes/PrivateRoute.jsx sem mudar o
// comportamento: a rota é liberada quando existe um token salvo.
//
// A função recebe o `storage` como argumento (em produção é o
// `localStorage`; nos testes, um objeto simples em memória), por
// isso pode ser testada sem mock de navegador ou de Router.

export const AUTH_TOKEN_KEY = "token";

/** Devolve true quando há um token salvo (não vazio). */
export function isAuthenticated(storage) {
  return Boolean(storage.getItem(AUTH_TOKEN_KEY));
}
