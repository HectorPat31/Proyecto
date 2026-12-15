import { Image, KeyboardAvoidingView, Platform, Pressable,
         ScrollView, StyleSheet, Text } from "react-native";
import { useLoginViewModel } from "@/viewmodels/useLoginViewModel";
import Boton from "@/views/components/Boton";
import CampoEntrada from "@/views/components/CampoEntrada";
import { colores, espacio, letra, radio } from "@/views/tema";

export default function LoginScreen() {
  const vm = useLoginViewModel();
  const entrar = vm.modo === "entrar";
  return (
    <KeyboardAvoidingView style={styles.pantalla}
      behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={styles.contenedor}>
        <Image source={require("../../assets/images/icon.png")} style={styles.logo} />
        <Text style={styles.titulo}>{entrar ? "Inicia sesión" : "Crea tu cuenta"}</Text>
        <CampoEntrada etiqueta="Correo" tipo="correo"
          valor={vm.correo} alCambiar={vm.setCorreo} />
        <CampoEntrada etiqueta="Contraseña" tipo="contrasena"
          valor={vm.contrasena} alCambiar={vm.setContrasena} />
        {vm.error && <Text style={styles.error}>{vm.error}</Text>}
        {vm.aviso && <Text style={styles.aviso}>{vm.aviso}</Text>}
        <Boton texto={entrar ? "Entrar" : "Registrarme"}
          alPresionar={vm.enviar} cargando={vm.cargando} />
        <Pressable onPress={vm.cambiarModo}>
          <Text style={styles.link}>
            {entrar ? "¿No tienes cuenta? Regístrate" : "¿Ya tienes cuenta? Inicia sesión"}
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colores.fondo },
  contenedor: { flexGrow: 1, justifyContent: "center",
                padding: espacio.xl, gap: espacio.s },
  logo: { width: 96, height: 96, borderRadius: radio.m,
          alignSelf: "center", marginBottom: espacio.l },
  titulo: { fontSize: letra.grande, fontWeight: "bold", color: colores.primario,
            textAlign: "center", marginBottom: espacio.l },
  error: { color: colores.error },
  aviso: { color: colores.exito },
  link: { color: colores.acento, textAlign: "center", marginTop: espacio.m },
});