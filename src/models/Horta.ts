export interface Horta {
  id?: string;
  nome: string;
  localizacao?: string;
  latitude: number;
  longitude: number;
}

export function criarHorta(params: {
  id?: string;
  nome: string;
  localizacao?: string;
  latitude: number;
  longitude: number;
}): Horta {
  return {
    ...(params.id ? { id: params.id } : {}),
    nome: params.nome.trim(),
    ...(params.localizacao?.trim()
      ? { localizacao: params.localizacao.trim() }
      : {}),
    latitude: params.latitude,
    longitude: params.longitude,
  };
}

export function getNomeHorta(horta: Horta): string {
  return horta.nome;
}

export function setNomeHorta(horta: Horta, nome: string): Horta {
  return { ...horta, nome: nome.trim() };
}

export function setLocalizacaoHorta(
  horta: Horta,
  latitude: number,
  longitude: number,
  localizacao?: string,
): Horta {
  return {
    ...horta,
    latitude,
    longitude,
    ...(localizacao?.trim() ? { localizacao: localizacao.trim() } : {}),
  };
}
