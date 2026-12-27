import { ActionTypes, AppDispatcher, FluxStore } from '../flux';

const initialState = {
  especies: [],
  carregando: false,
  erro: null,
  especieEscolhida: null,
  cuidadosPorPid: {},
  carregandoDetalhe: false,
  erroDetalhe: null,
};

function mensagemDeErro(erroRecebido, mensagemPorOmissao) {
  if (typeof erroRecebido === 'string' && erroRecebido !== '') {
    return erroRecebido;
  }
  return mensagemPorOmissao;
}

function especieReducer(state = initialState, action) {
  if (!action) {
    return state;
  }

  switch (action.type) {
    case ActionTypes.ESPECIE_PESQUISAR:
      return {
        ...state,
        especies: [],
        carregando: true,
        erro: null,
      };
    case ActionTypes.ESPECIE_PESQUISADA: {
      let especies = [];
      if (Array.isArray(action.especies)) {
        especies = action.especies;
      }

      return {
        ...state,
        especies,
        carregando: false,
        erro: null,
      };
    }
    case ActionTypes.ESPECIE_PESQUISAR_ERRO:
      return {
        ...state,
        carregando: false,
        erro: mensagemDeErro(action.erro, 'Erro ao pesquisar as espécies.'),
      };
    case ActionTypes.ESPECIE_SELECIONAR: {
      let escolhida = null;
      if (action.especie !== null && action.especie !== undefined) {
        escolhida = criarEspecie(action.especie);
      }

      return {
        ...state,
        especies: [],
        carregando: false,
        especieEscolhida: escolhida,
      };
    }
    case ActionTypes.ESPECIE_DETALHE_CARREGAR:
      return {
        ...state,
        carregandoDetalhe: true,
        erroDetalhe: null,
      };
    case ActionTypes.ESPECIE_DETALHE_CARREGADO: {
      const novoMapa = { ...state.cuidadosPorPid };
      if (
        typeof action.pid === 'string' &&
        action.pid.trim() !== '' &&
        action.cuidados !== null &&
        action.cuidados !== undefined
      ) {
        const pidLimpo = action.pid.trim();
        novoMapa[pidLimpo] = criarCuidadosEspecie(action.cuidados);
      }

      return {
        ...state,
        cuidadosPorPid: novoMapa,
        carregandoDetalhe: false,
        erroDetalhe: null,
      };
    }
    case ActionTypes.ESPECIE_DETALHE_ERRO:
      return {
        ...state,
        carregandoDetalhe: false,
        erroDetalhe: mensagemDeErro(
          action.erro,
          'Não foi possível carregar os detalhes da espécie.',
        ),
      };
    case ActionTypes.ESPECIE_LIMPAR_PESQUISA:
      return {
        ...state,
        especies: [],
        carregando: false,
        erro: null,
        especieEscolhida: null,
      };
    default:
      return state;
  }
}

export function getEspecies(state) {
  return state.especies;
}

export function getEspecieEscolhida(state) {
  return state.especieEscolhida;
}

export function getCuidadosPorPid(state, pid) {
  if (typeof pid !== 'string') {
    return null;
  }

  const pidLimpo = pid.trim();
  if (pidLimpo === '') {
    return null;
  }

  const cuidados = state.cuidadosPorPid[pidLimpo];
  if (cuidados === undefined) {
    return null;
  }

  return cuidados;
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
