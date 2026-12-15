import { FlatList, StyleSheet, Text } from "react-native";
import { useHistorialViewModel } from "@/viewmodels/useHistorialViewModel";
import TarjetaResultado from "@/views/components/TarjetaResultado";
import { colores, espacio, letra } from "@/views/tema";

export default function HistorialScreen() {
  const vm = useHistorialViewModel();

  if (vm.vacio) {
    return <Text style={styles.vacio}>Aún no hay predicciones</Text>;
  }

  return (
    <FlatList
      data={vm.registros}
      keyExtractor={(r) => r.id}
      renderItem={({ item }) => (
        <TarjetaResultado prediccion={item} fecha={item.fecha} />
      )}
      contentContainerStyle={styles.lista}
    />
  );
}

const styles = StyleSheet.create({
  lista: { padding: espacio.l, gap: espacio.m },
  vacio: { margin: espacio.xl, fontSize: letra.normal, color: colores.textoSuave,
           textAlign: "center" },
});