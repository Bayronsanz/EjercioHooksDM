import React, { useState, useContext } from "react";
import { View, TextInput, Button } from "react-native";
import { ContextoEstudiantes } from "../context/ContextoEstudiantes";

export default function EstudiantesNuevos() {
  const { addStudent } = useContext(ContextoEstudiantes);
  const [nombre, setNombre] = useState("");

  return (
    <View style={style}>
      <TextInput
        placeholder="Ingrese nombre"
        value={nombre}
        onChangeText={setNombre}
      />
      <Button title="Agregar" onPress={() => addStudent(nombre)} />
    </View>
  );
}

const style =({
    marginTop: 20, 
    textAlign: "center",
})