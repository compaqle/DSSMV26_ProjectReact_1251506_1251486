import { AppDispatcher, FluxStore } from '../flux';

const initialState = {
  especies: [],
  cuidadosPorPid: {},
};

function especieReducer(state = initialState) {
  return state;
}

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

export function criarCuidadosEspecie(params = {}) {
  return {
    minTemp: params.minTemp ?? null,
    maxTemp: params.maxTemp ?? null,
    minEnvHumid: params.minEnvHumid ?? null,
    maxEnvHumid: params.maxEnvHumid ?? null,
    minLightLux: params.minLightLux ?? null,
    maxLightLux: params.maxLightLux ?? null,
    minSoilMoist: params.minSoilMoist ?? null,
    maxSoilMoist: params.maxSoilMoist ?? null,
    minSoilEc: params.minSoilEc ?? null,
    maxSoilEc: params.maxSoilEc ?? null,
    categoria: params.categoria?.trim() ?? '',
    origem: params.origem?.trim() ?? '',
    imagemUrl: params.imagemUrl?.trim() ?? '',
  };
}

export const EspecieStore = new FluxStore(
  AppDispatcher,
  especieReducer,
  initialState,
);
