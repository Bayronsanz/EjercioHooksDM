import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import ProviderLista from './Providers/ProviderLista';
import ListaEstudiantes from './Components/ListaEstudiantes';
import EstudiantesNuevos from './Providers/EstudiantesNuevos';

export default function App() {
  return (
    <View style={style}>
      <Text style={style}>Ejercico clases Hooks</Text>
      <ProviderLista>
        <EstudiantesNuevos></EstudiantesNuevos>
        <ListaEstudiantes></ListaEstudiantes>
      </ProviderLista>
    </View>
  );
}

const style =({
    marginTop: 50, 
    text: "center",
})
