import { useEffect, useState } from "react";
import { Usuario } from "@/models/Usuario";
import { cerrarSesion, escucharSesion } from "@/services/auth";

export function useSesionViewModel() {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [cargando, setCargando] = useState(true);

  // Al abrir la app, Supabase avisa si ya había una sesión guardada
  useEffect(() => {
    return escucharSesion((u) => {
      setUsuario(u);
      setCargando(false);
    });
  }, []);

  return { usuario, cargando, cerrarSesion };
}