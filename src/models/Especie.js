export function criarEspecie(params) {
  const pid = params.pid.trim();
  const nomeCientifico = params.nomeCientifico?.trim() || pid;
  const apelido = params.apelido?.trim() ?? '';

  return { pid, nomeCientifico, apelido };
}

export function getNomeEspecie(especie) {
  if (
    especie.apelido &&
    especie.apelido.toLowerCase() !== especie.nomeCientifico.toLowerCase()
  ) {
    return `${especie.nomeCientifico} (${especie.apelido})`;
  }
  return especie.nomeCientifico;
}
