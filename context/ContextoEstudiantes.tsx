import { createContext } from "react";

export interface ListaDeEstudiantes {
  iid: string;
  nam: string;
}

export interface ContextoEstudiantes {
  ListaEstudiantes: ListaDeEstudiantes[];
  addStudent: (nam: string) => void;
}

export const ContextoEstudiantes = createContext<ContextoEstudiantes>({
  ListaEstudiantes: [],
  addStudent: () => {}
});
