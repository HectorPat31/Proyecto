import { AuthError, Session } from "@supabase/supabase-js";
import { Usuario } from "@/models/Usuario";
import { supabase } from "@/services/supabase";

// Mensajes en español para los errores más comunes de Supabase
const MENSAJES: Record<string, string> = {
  invalid_credentials: "Correo o contraseña incorrectos",
  email_not_confirmed: "Confirma tu correo antes de entrar",
  user_already_exists: "Ya existe una cuenta con ese correo",
  weak_password: "La contraseña es muy débil",
  over_email_send_rate_limit: "Demasiados intentos. Espera unos minutos",
};

function traducir(error: AuthError): Error {
  return new Error(MENSAJES[error.code ?? ""] ?? error.message);
}

function aUsuario(sesion: Session | null): Usuario | null {
  if (!sesion) return null;
  return { id: sesion.user.id, email: sesion.user.email ?? "" };
}

export async function iniciarSesion(email: string, password: string): Promise<void> {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw traducir(error);
}

// Regresa true si Supabase pide confirmar el correo antes de entrar
export async function registrarse(email: string, password: string): Promise<boolean> {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw traducir(error);
  return data.session === null;
}

export async function cerrarSesion(): Promise<void> {
  await supabase.auth.signOut();
}

// Avisa cada vez que alguien entra o sale. Regresa la función para dejar de escuchar.
export function escucharSesion(alCambiar: (u: Usuario | null) => void): () => void {
  const { data } = supabase.auth.onAuthStateChange((_evento, sesion) => {
    alCambiar(aUsuario(sesion));
  });
  return () => data.subscription.unsubscribe();
}