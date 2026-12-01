export type TipoAviso =

  | 'TEMPERATURA_BAIXA'
  | 'TEMPERATURA_ALTA'
  | 'HUMIDADE_SOLO_BAIXA'
  | 'HUMIDADE_SOLO_ALTA';

export interface Aviso {
  plantaId?: string;
  hortaId: string;
  nomePlanta: string;
  tipo: TipoAviso;
  mensagem: string;
  dataHora: number;
}

export function criarAviso(params: {
  plantaId?: string;
  hortaId: string;
  nomePlanta: string;
  tipo: TipoAviso;
  mensagem: string;
  dataHora?: number;
}): Aviso {
  return {
    ...(params.plantaId ? { plantaId: params.plantaId } : {}),
    hortaId: params.hortaId,
    nomePlanta: params.nomePlanta.trim(),
    tipo: params.tipo,
    mensagem: params.mensagem,
    dataHora: params.dataHora ?? Date.now(),
  };
}
