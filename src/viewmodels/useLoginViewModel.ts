import { useState } from "react";
import { iniciarSesion, registrarse } from "@/services/auth";

type Modo = "entrar" | "registro";

export function useLoginViewModel() {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [modo, setModo] = useState<Modo>("entrar");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);

  function cambiarModo() {
    setModo(modo === "entrar" ? "registro" : "entrar");
    setError(null);
    setAviso(null);
  }

  async function enviar() {
    const email = correo.trim().toLowerCase();
    if (!email.includes("@")) {
      setError("Escribe un correo válido");
      return;
    }
    if (contrasena.length < 6) {
      setError("La contraseña necesita al menos 6 caracteres");
      return;
    }
    setCargando(true);
    setError(null);
    setAviso(null);
    try {
      if (modo === "entrar") {
        await iniciarSesion(email, contrasena);
      } else {
        const confirmar = await registrarse(email, contrasena);
        if (confirmar) {
          setAviso("Te enviamos un correo. Confírmalo y luego inicia sesión");
          setModo("entrar");
        }
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo iniciar sesión");
    } finally {
      setCargando(false);
    }
  }

  return {
    correo, contrasena, modo, cargando, error, aviso,
    setCorreo, setContrasena, cambiarModo, enviar,
  };
}