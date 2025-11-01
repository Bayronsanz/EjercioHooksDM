import React, { ReactNode, useState, useEffect } from "react";
import { View, Text } from "react-native";
import { ContextoEstudiantes, ListaDeEstudiantes } from "../context/ContextoEstudiantes";

interface Props {
  children: ReactNode;
}

export default function ProviderLista({ children }: Props) {
  const [ListaEstudiantes, setListaEstudiantes] = useState<ListaDeEstudiantes[]>([
    { iid: "1", nam: "Juan" },
    { iid: "2", nam: "María" },
    { iid: "3", nam: "Carlos" },
    { iid: "4", nam: "Pedro" },
    { iid: "5", nam: "Ana" },
    { iid: "6", nam: "Luis" },
    { iid: "7", nam: "Sofía" },
    { iid: "8", nam: "Javier" },
    { iid: "9", nam: "Elena" },
    { iid: "10", nam: "Diego" },
  ]);

  useEffect(() => {
    setTimeout(() => {
      setListaEstudiantes((prev) => [
        ...prev,
        { iid: "11", nam: "Nuevo estudiante prueba" },
      ]);
    }, 5000);
  }, []);

  const añadirEstudiante = (nam: string) => {
    const nuevoEstudiante: ListaDeEstudiantes = {
      iid: (ListaEstudiantes.length + 1).toString(),
      nam,
    };
    setListaEstudiantes([...ListaEstudiantes, nuevoEstudiante]);
  };

  return (
    <ContextoEstudiantes.Provider value={{ ListaEstudiantes, addStudent: añadirEstudiante }}>
      <View>
        <Text>Provider Lista</Text>
        {children}
      </View>
    </ContextoEstudiantes.Provider>
  );
}
