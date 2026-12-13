import { AppDispatcher, FluxStore } from '../flux';

const initialState = {
  especies: [],
  cuidadosPorPid: {},
};

function especieReducer(state = initialState) {
  return state;
}

function numeroOuNulo(valor) {
  if (valor === null || valor === undefined) {
    return null;
  }
  return valor;
}

function textoOuVazio(valor) {
  if (valor === null || valor === undefined) {
    return '';
  }

  const texto = valor.trim();
  return texto;
}

export function criarEspecie(params) {
  const pid = params.pid.trim();

  let nomeCientifico = pid;
  if (params.nomeCientifico !== null && params.nomeCientifico !== undefined) {
    const texto = params.nomeCientifico.trim();
    if (texto !== '') {
      nomeCientifico = texto;
    }
  }

  const apelido = textoOuVazio(params.apelido);

  return { pid, nomeCientifico, apelido };
}

export function getNomeEspecie(especie) {
  if (
    especie.apelido !== '' &&
    especie.apelido.toLowerCase() !== especie.nomeCientifico.toLowerCase()
  ) {
    return `${especie.nomeCientifico} (${especie.apelido})`;
  }

  return especie.nomeCientifico;
}

export function criarCuidadosEspecie(params) {
  let dados = params;
  if (dados === null || dados === undefined) {
    dados = {};
  }

  return {
    minTemp: numeroOuNulo(dados.minTemp),
    maxTemp: numeroOuNulo(dados.maxTemp),
    minEnvHumid: numeroOuNulo(dados.minEnvHumid),
    maxEnvHumid: numeroOuNulo(dados.maxEnvHumid),
    minLightLux: numeroOuNulo(dados.minLightLux),
    maxLightLux: numeroOuNulo(dados.maxLightLux),
    minSoilMoist: numeroOuNulo(dados.minSoilMoist),
    maxSoilMoist: numeroOuNulo(dados.maxSoilMoist),
    minSoilEc: numeroOuNulo(dados.minSoilEc),
    maxSoilEc: numeroOuNulo(dados.maxSoilEc),
    categoria: textoOuVazio(dados.categoria),
    origem: textoOuVazio(dados.origem),
    imagemUrl: textoOuVazio(dados.imagemUrl),
  };
}

export function criarEspecieStore() {
  return new FluxStore(AppDispatcher, especieReducer, initialState);
}
