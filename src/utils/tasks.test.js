import { describe, expect, it } from "vitest";

import { filterTasks, getTaskStats, isValidTaskTitle } from "./tasks.js";

const sampleTasks = [
  { _id: "1", title: "Estudar React", completed: false, favorite: true },
  { _id: "2", title: "Fazer exercícios", completed: true, favorite: false },
  { _id: "3", title: "Ler documentação do React", completed: true, favorite: true },
];

describe("filterTasks", () => {
  it("filtra por trecho do título sem diferenciar maiúsculas de minúsculas", () => {
    const result = filterTasks(sampleTasks, "REACT", "all");

    expect(result.map((task) => task._id)).toEqual(["1", "3"]);
  });

  it("devolve todas as tarefas quando a busca está vazia", () => {
    expect(filterTasks(sampleTasks, "", "all")).toEqual(sampleTasks);
  });

  it("devolve só as favoritas quando a visão é 'favorites'", () => {
    const result = filterTasks(sampleTasks, "", "favorites");

    expect(result.map((task) => task._id)).toEqual(["1", "3"]);
  });

  it("combina busca e visão de favoritas", () => {
    const result = filterTasks(sampleTasks, "documentação", "favorites");

    expect(result.map((task) => task._id)).toEqual(["3"]);
  });

  it("devolve lista vazia quando nada corresponde à busca", () => {
    expect(filterTasks(sampleTasks, "cozinhar", "all")).toEqual([]);
  });
});

describe("getTaskStats", () => {
  it("conta o total e quantas estão concluídas", () => {
    expect(getTaskStats(sampleTasks)).toEqual({ total: 3, completed: 2 });
  });

  it("devolve zeros para a lista vazia", () => {
    expect(getTaskStats([])).toEqual({ total: 0, completed: 0 });
  });
});

describe("isValidTaskTitle", () => {
  it("rejeita título vazio", () => {
    expect(isValidTaskTitle("")).toBe(false);
  });

  it("aceita título com texto", () => {
    expect(isValidTaskTitle("Comprar pão")).toBe(true);
  });

  it("aceita título só com espaços, como o código atual faz", () => {
    // Comportamento real de TaskForm.jsx hoje (`if (!title)`): só a
    // string vazia barra o envio. Este teste trava esse comportamento
    // para que uma mudança nele seja uma decisão, não um acidente.
    expect(isValidTaskTitle("   ")).toBe(true);
  });
});
