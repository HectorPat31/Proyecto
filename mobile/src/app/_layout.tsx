import { Stack } from "expo-router";
import { useSesionViewModel } from "@/viewmodels/useSesionViewModel";
import { colores } from "@/views/tema";

export default function Layout() {
  const sesion = useSesionViewModel();

  // Mientras Supabase revisa si hay una sesión guardada, no muestra nada
  if (sesion.cargando) return null;

  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: colores.primario },
      headerTintColor: colores.sobrePrimario,
      headerTitleStyle: { fontWeight: "bold" },
      contentStyle: { backgroundColor: colores.fondo },
    }}>
      {/* Sin sesión: solo existe la pantalla de login */}
      <Stack.Protected guard={!sesion.usuario}>
        <Stack.Screen name="login" options={{ headerShown: false }} />
      </Stack.Protected>

      {/* Con sesión: las pantallas de la app */}
      <Stack.Protected guard={!!sesion.usuario}>
        <Stack.Screen name="index"
          options={{ title: "Nueva predicción" }} />
        <Stack.Screen name="historial"
          options={{ title: "Historial" }} />
      </Stack.Protected>
    </Stack>
  );
}