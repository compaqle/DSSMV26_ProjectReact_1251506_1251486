import { AppDispatcher, FluxStore } from '../flux';

const initialState = {
  plantas: [],
};

function plantaReducer(state = initialState) {
  return state;
}

function textoOpcional(valor) {
  if (valor === null || valor === undefined) {
    return null;
  }

  const texto = valor.trim();
  if (texto === '') {
    return null;
  }

  return texto;
}

export function criarPlanta(params) {
  let id = null;
  if (params.id !== null && params.id !== undefined) {
    id = params.id;
  }

  let ultimaRega = params.ultimaRega;
  if (ultimaRega === null || ultimaRega === undefined) {
    ultimaRega = 0;
  }

  let diario = [];
  if (Array.isArray(params.diario)) {
    diario = [...params.diario];
  }

  return {
    id,
    hortaId: params.hortaId,
    nome: params.nome.trim(),
    especie: params.especie.trim(),
    pid: textoOpcional(params.pid),
    ultimaRega,
    diario,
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

export function criarRegistoDiario(params) {
  let id = null;
  if (params.id !== null && params.id !== undefined) {
    id = params.id;
  }

  let dataHora = params.dataHora;
  if (dataHora === null || dataHora === undefined) {
    dataHora = Date.now();
  }

  let fotoBase64 = params.fotoBase64;
  if (typeof fotoBase64 !== 'string') {
    fotoBase64 = '';
  }

  return {
    id,
    texto: params.texto.trim(),
    dataHora,
    fotoBase64,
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

export function criarPlantaStore() {
  return new FluxStore(AppDispatcher, plantaReducer, initialState);
}
