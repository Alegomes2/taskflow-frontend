// Lógica pura do painel de tarefas, extraída de
// src/pages/Dashboard.jsx e src/components/TaskForm.jsx sem mudar o
// comportamento.
//
// Estas funções não dependem de React, da API (Axios) nem do DOM:
// recebem dados e devolvem dados novos, por isso podem ser testadas
// com Vitest sem mock de rede, rota ou componente.

/**
 * Filtra as tarefas como fazia Dashboard.jsx: busca por trecho do
 * título (sem diferenciar maiúsculas/minúsculas) e, quando a visão
 * é "favorites", só as favoritas. Qualquer outra visão devolve todas
 * as que passaram pela busca.
 */
export function filterTasks(tasks, search = "", view = "all") {
  return tasks
    .filter((task) => task.title.toLowerCase().includes(search.toLowerCase()))
    .filter((task) => {
      if (view === "favorites") return task.favorite;
      return true;
    });
}

/** Estatísticas exibidas no painel: total e quantas estão concluídas. */
export function getTaskStats(tasks) {
  return {
    total: tasks.length,
    completed: tasks.filter((task) => task.completed).length,
  };
}

/**
 * Mesma regra de TaskForm.jsx: só o título vazio barra o envio.
 * Atenção: um título só com espaços é aceito aqui, porque o código
 * original só testava `if (!title)` — este teste trava esse
 * comportamento atual para que ninguém o mude sem perceber.
 */
export function isValidTaskTitle(title) {
  return Boolean(title);
}
