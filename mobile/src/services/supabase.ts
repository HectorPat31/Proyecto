import "expo-sqlite/localStorage/install";
import { createClient } from "@supabase/supabase-js";
import { AppState } from "react-native";

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const SUPABASE_KEY = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

// Cliente único de Supabase para toda la app
export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    storage: localStorage,     // guarda la sesión en el teléfono
    autoRefreshToken: true,    // renueva la sesión antes de que caduque
    persistSession: true,      // sigue dentro al cerrar y abrir la app
    detectSessionInUrl: false, // en el teléfono no hay URL que leer
  },
});

// Renueva la sesión solo mientras la app está en pantalla
AppState.addEventListener("change", (estado) => {
  if (estado === "active") supabase.auth.startAutoRefresh();
  else supabase.auth.stopAutoRefresh();
});