export function criarAviso(params) {
  return {
    ...(params.plantaId ? { plantaId: params.plantaId } : {}),
    hortaId: params.hortaId,
    nomePlanta: params.nomePlanta.trim(),
    tipo: params.tipo,
    mensagem: params.mensagem,
    dataHora: params.dataHora ?? Date.now(),
  };
}
