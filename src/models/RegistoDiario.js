export function criarRegistoDiario(params) {
  return {
    ...(params.id ? { id: params.id } : {}),
    texto: params.texto.trim(),
    dataHora: params.dataHora ?? Date.now(),
    fotoBase64: params.fotoBase64 ?? '',
  };
}

export function getTextoRegisto(registo) {
  return registo.texto;
}

export function setTextoRegisto(registo, texto) {
  return { ...registo, texto: texto.trim() };
}

export function setFotoRegisto(registo, fotoBase64) {
  return { ...registo, fotoBase64 };
}
