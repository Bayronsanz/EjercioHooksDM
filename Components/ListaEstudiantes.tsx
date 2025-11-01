import React, { useContext } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { ContextoEstudiantes } from "../context/ContextoEstudiantes";

export default function ListaEstudiantes() {
  const { ListaEstudiantes } = useContext(ContextoEstudiantes);

  return (
    <View>
      <Text>Lista de Estudiantes</Text>

      <FlatList
        data={ListaEstudiantes}
        keyExtractor={(item) => item.iid}
        renderItem={({ item }) => (
          <Text>
            {item.iid}. {item.nam}
          </Text>
        )}
      />
    </View>
  );
}
