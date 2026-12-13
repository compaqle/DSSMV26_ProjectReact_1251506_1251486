import { AppDispatcher, FluxStore } from '../flux';

const initialState = {
  avisos: [],
};

function avisoReducer(state = initialState) {
  return state;
}

function dataHoraOuAgora(valor) {
  if (valor === null || valor === undefined) {
    return Date.now();
  }
  return valor;
}

export function criarAviso(params) {
  let plantaId = null;
  if (params.plantaId !== null && params.plantaId !== undefined) {
    plantaId = params.plantaId;
  }

  return {
    plantaId,
    hortaId: params.hortaId,
    nomePlanta: params.nomePlanta.trim(),
    tipo: params.tipo,
    mensagem: params.mensagem,
    dataHora: dataHoraOuAgora(params.dataHora),
  };
}

export function criarAvisoStore() {
  return new FluxStore(AppDispatcher, avisoReducer, initialState);
}
