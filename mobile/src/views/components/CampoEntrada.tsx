import { StyleSheet, Text, TextInput, View } from "react-native";
import { colores, espacio, letra, radio } from "@/views/tema";

type Props = {
  etiqueta: string;
  valor: string;
  tipo: "numero" | "texto" | "correo" | "contrasena";
  alCambiar: (texto: string) => void;
};

export default function CampoEntrada({ etiqueta, valor, tipo, alCambiar }: Props) {
  return (
    <View style={styles.caja}>
      <Text style={styles.etiqueta}>{etiqueta}</Text>
      <TextInput style={styles.input} value={valor} onChangeText={alCambiar}
        keyboardType={tipo === "numero" ? "numeric"
          : tipo === "correo" ? "email-address" : "default"}
        autoCapitalize={tipo === "correo" || tipo === "contrasena" ? "none" : "sentences"}
        secureTextEntry={tipo === "contrasena"}
        multiline={tipo === "texto"}
        placeholderTextColor={colores.textoSuave} />
    </View>
  );
}

const styles = StyleSheet.create({
  caja: { marginBottom: espacio.m },
  etiqueta: { fontSize: letra.chica, color: colores.textoSuave,
              marginBottom: espacio.xs },
  input: { borderWidth: 1, borderColor: colores.borde, borderRadius: radio.s,
           padding: espacio.m, fontSize: letra.normal, color: colores.texto,
           backgroundColor: colores.fondo },
});