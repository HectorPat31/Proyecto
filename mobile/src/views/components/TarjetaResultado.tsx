import { StyleSheet, Text, View } from "react-native";
import { Prediccion } from "@/models/Prediccion";
import { colores, espacio, letra, radio } from "@/views/tema";

type Props = { prediccion: Prediccion; fecha?: string };

export default function TarjetaResultado({ prediccion, fecha }: Props) {
  const porcentaje = Math.round(prediccion.confianza * 100);
  return (
    <View style={styles.tarjeta}>
      <Text style={styles.etiqueta}>{prediccion.etiqueta}</Text>
      <Text style={styles.confianza}>Confianza: {porcentaje} %</Text>
      <View style={styles.barra}>
        <View style={[styles.relleno, { width: `${porcentaje}%` }]} />
      </View>
      {fecha && <Text style={styles.fecha}>{fecha}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: { backgroundColor: colores.superficie, borderRadius: radio.m,
             padding: espacio.l, borderLeftWidth: 4,
             borderLeftColor: colores.acento },
  etiqueta: { fontSize: letra.titulo, fontWeight: "bold", color: colores.primario },
  confianza: { color: colores.texto, marginTop: espacio.xs },
  barra: { height: 8, backgroundColor: colores.borde, borderRadius: radio.s,
           marginTop: espacio.s, overflow: "hidden" },
  relleno: { height: "100%", backgroundColor: colores.acento },
  fecha: { color: colores.textoSuave, marginTop: espacio.s, fontSize: letra.chica },
});