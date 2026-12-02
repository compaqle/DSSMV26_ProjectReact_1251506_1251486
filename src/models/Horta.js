export function criarHorta(params) {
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

export function getNomeHorta(horta) {
  return horta.nome;
}

export function setNomeHorta(horta, nome) {
  return { ...horta, nome: nome.trim() };
}

export function setLocalizacaoHorta(horta, latitude, longitude, localizacao) {
  return {
    ...horta,
    latitude,
    longitude,
    ...(localizacao?.trim() ? { localizacao: localizacao.trim() } : {}),
  };
}
