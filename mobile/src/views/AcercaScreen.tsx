import { StyleSheet, Text, View } from "react-native";
import { colores, fuente, letra } from "@/views/tema";

export default function AcercaScreen() {
  return (
    <View style={styles.pantalla}>
      <Text style={styles.texto}>Acerca: en construcción</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, alignItems: "center", justifyContent: "center" },
  texto: { fontSize: letra.normal, fontFamily: fuente.normal,
           color: colores.textoSuave },
});