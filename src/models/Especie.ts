export interface Especie {
  pid: string;
  nomeCientifico: string;
  apelido: string;
}

export function criarEspecie(params: {
  pid: string;
  nomeCientifico?: string | null;
  apelido?: string | null;
}): Especie {
  const pid = params.pid.trim();
  const nomeCientifico = params.nomeCientifico?.trim() || pid;
  const apelido = params.apelido?.trim() ?? '';

  return { pid, nomeCientifico, apelido };
}

export function getNomeEspecie(especie: Especie): string {
  if (
    especie.apelido &&
    especie.apelido.toLowerCase() !== especie.nomeCientifico.toLowerCase()
  ) {
    return `${especie.nomeCientifico} (${especie.apelido})`;
  }
  return especie.nomeCientifico;
}
