import { ACERCA } from "@/models/acerca";
import { CAMPOS } from "@/models/campos";

export function useAcercaViewModel() {
  return {
    ...ACERCA,
    // Los datos que pide el modelo, tal como los ve el usuario
    campos: CAMPOS.map((c) => c.etiqueta),
  };
}