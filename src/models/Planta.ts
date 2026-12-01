import { RegistoDiario } from './RegistoDiario';

export interface Planta {
  id?: string;
  hortaId: string;
  nome: string;
  especie: string;
  pid?: string;
  ultimaRega: number;
  diario: RegistoDiario[];
}

export function criarPlanta(params: {
  id?: string;
  hortaId: string;
  nome: string;
  especie: string;
  pid?: string;
  ultimaRega?: number;
  diario?: RegistoDiario[];
}): Planta {
  return {
    ...(params.id ? { id: params.id } : {}),
    hortaId: params.hortaId,
    nome: params.nome.trim(),
    especie: params.especie.trim(),
    ...(params.pid?.trim() ? { pid: params.pid.trim() } : {}),
    ultimaRega: params.ultimaRega ?? 0,
    diario: params.diario ? [...params.diario] : [],
  };
}

export function getNomePlanta(planta: Planta): string {
  return planta.nome;
}

export function setNomePlanta(planta: Planta, nome: string): Planta {
  return { ...planta, nome: nome.trim() };
}

export function setUltimaRega(planta: Planta, ultimaRega: number): Planta {
  return { ...planta, ultimaRega };
}

export function setDiarioPlanta(
  planta: Planta,
  diario: RegistoDiario[],
): Planta {
  return { ...planta, diario: [...diario] };
}
