import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";
import { colores, espacio, fuente, letra, radio, sombra } from "@/views/tema";

type Props = {
  texto: string;
  alPresionar: () => void;
  cargando?: boolean;
  variante?: "primario" | "secundario";
};

export default function Boton({ texto, alPresionar, cargando = false,
                                variante = "primario" }: Props) {
  const primario = variante === "primario";
  return (
    <Pressable onPress={alPresionar} disabled={cargando}
      style={({ pressed }) => [
        styles.base,
        primario ? styles.primario : styles.secundario,
        (pressed || cargando) && styles.presionado,
      ]}>
      {cargando
        ? <ActivityIndicator color={primario ? colores.sobrePrimario : colores.primario} />
        : <Text style={[styles.texto, !primario && styles.textoSecundario]}>{texto}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { padding: espacio.m + 2, borderRadius: radio.total, alignItems: "center" },
  primario: { backgroundColor: colores.primario, boxShadow: sombra.suave },
  secundario: { borderWidth: 1, borderColor: colores.primario },
  presionado: { opacity: 0.7, transform: [{ scale: 0.98 }] },
  texto: { color: colores.sobrePrimario, fontFamily: fuente.negrita,
           fontSize: letra.normal },
  textoSecundario: { color: colores.primario },
});