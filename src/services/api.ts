import { Entrada, Prediccion } from "@/models/Prediccion";

const API_URL = process.env.EXPO_PUBLIC_API_URL;

export async function predecir(entrada: Entrada): Promise<Prediccion> {
  const res = await fetch(`${API_URL}/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(entrada),
  });
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}