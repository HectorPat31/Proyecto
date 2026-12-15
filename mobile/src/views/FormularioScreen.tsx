import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";
import { CAMPOS } from "@/models/campos";
import { usePrediccionViewModel } from "@/viewmodels/usePrediccionViewModel";
import { useSesionViewModel } from "@/viewmodels/useSesionViewModel";
import Boton from "@/views/components/Boton";
import CampoEntrada from "@/views/components/CampoEntrada";
import TarjetaResultado from "@/views/components/TarjetaResultado";
import { colores, espacio, letra } from "@/views/tema";

export default function FormularioScreen() {
  const vm = usePrediccionViewModel();
  const sesion = useSesionViewModel();
  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <Text style={styles.saludo}>Hola, {sesion.usuario?.email}</Text>
      {CAMPOS.map((c) => (
        <CampoEntrada key={c.clave} etiqueta={c.etiqueta} tipo={c.tipo}
          valor={vm.campos[c.clave]}
          alCambiar={(t) => vm.actualizar(c.clave, t)} />
      ))}
      <Boton texto="Predecir" alPresionar={vm.enviar} cargando={vm.cargando} />
      {vm.error && <Text style={styles.error}>{vm.error}</Text>}
      {vm.resultado && <TarjetaResultado prediccion={vm.resultado} />}
      <Link href="/historial" style={styles.link}>Ver historial</Link>
      <View style={styles.separador} />
      <Boton texto="Cerrar sesión" variante="secundario"
        alPresionar={sesion.cerrarSesion} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: { padding: espacio.xl - 4, gap: espacio.s },
  saludo: { color: colores.textoSuave, fontSize: letra.chica,
            marginBottom: espacio.s },
  error: { color: colores.error },
  link: { color: colores.acento, textAlign: "center", marginTop: espacio.m },
  separador: { height: espacio.l },
});