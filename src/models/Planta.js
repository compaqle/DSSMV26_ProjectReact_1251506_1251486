export function criarPlanta(params) {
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

export function getNomePlanta(planta) {
  return planta.nome;
}

export function setNomePlanta(planta, nome) {
  return { ...planta, nome: nome.trim() };
}

export function setUltimaRega(planta, ultimaRega) {
  return { ...planta, ultimaRega };
}

export function setDiarioPlanta(planta, diario) {
  return { ...planta, diario: [...diario] };
}
