import { AppDispatcher, FluxStore } from '../flux';

const initialState = {
  plantas: [],
};

function plantaReducer(state = initialState) {
  return state;
}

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

export const PlantaStore = new FluxStore(
  AppDispatcher,
  plantaReducer,
  initialState,
);
