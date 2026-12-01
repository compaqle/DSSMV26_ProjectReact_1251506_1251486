export interface RegistoDiario {
  id?: string;
  texto: string;
  dataHora: number;
  fotoBase64: string;
}

export function criarRegistoDiario(params: {
  id?: string;
  texto: string;
  dataHora?: number;
  fotoBase64?: string;
}): RegistoDiario {
  return {
    ...(params.id ? { id: params.id } : {}),
    texto: params.texto.trim(),
    dataHora: params.dataHora ?? Date.now(),
    fotoBase64: params.fotoBase64 ?? '',
  };
}

export function getTextoRegisto(registo: RegistoDiario): string {
  return registo.texto;
}

export function setTextoRegisto(
  registo: RegistoDiario,
  texto: string,
): RegistoDiario {
  return { ...registo, texto: texto.trim() };
}

export function setFotoRegisto(
  registo: RegistoDiario,
  fotoBase64: string,
): RegistoDiario {
  return { ...registo, fotoBase64 };
}
