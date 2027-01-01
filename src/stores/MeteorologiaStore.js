import { ActionTypes, AppDispatcher, FluxStore } from '../flux';

const initialState = {
  previsoesPorHorta: {},
  carregando: false,
  erro: null,
};

function mensagemDeErro(erroRecebido, mensagemPorOmissao) {
  if (typeof erroRecebido === 'string' && erroRecebido !== '') {
    return erroRecebido;
  }
  return mensagemPorOmissao;
}

function meteorologiaReducer(state = initialState, action) {
  if (!action) {
    return state;
  }

  switch (action.type) {
    case ActionTypes.METEOROLOGIA_CARREGAR:
      return {
        ...state,
        carregando: true,
        erro: null,
      };
    case ActionTypes.METEOROLOGIA_CARREGADA: {
      const novoMapa = { ...state.previsoesPorHorta };
      if (
        action.hortaId !== null &&
        action.hortaId !== undefined &&
        String(action.hortaId).trim() !== ''
      ) {
        const chave = String(action.hortaId).trim();
        let previsoes = [];
        if (Array.isArray(action.previsoes)) {
          previsoes = [...action.previsoes];
        }
        novoMapa[chave] = previsoes;
      }

      return {
        ...state,
        previsoesPorHorta: novoMapa,
        carregando: false,
        erro: null,
      };
    }
    case ActionTypes.METEOROLOGIA_ERRO:
      return {
        ...state,
        carregando: false,
        erro: mensagemDeErro(
          action.erro,
          'Não foi possível carregar a meteorologia.',
        ),
      };
    default:
      return state;
  }
}

export function getPrevisoesDaHorta(state, hortaId) {
  if (hortaId === null || hortaId === undefined) {
    return [];
  }

  const chave = String(hortaId).trim();
  if (chave === '') {
    return [];
  }

  const previsoes = state.previsoesPorHorta[chave];
  if (!Array.isArray(previsoes)) {
    return [];
  }

  return previsoes;
}

function procurarExtremo(previsoes, agora, escolherNovo) {
  if (!Array.isArray(previsoes)) {
    return null;
  }

  let escolhido = null;
  for (let i = 0; i < previsoes.length; i += 1) {
    const registo = previsoes[i];
    if (registo === null || registo === undefined) {
      continue;
    }
    if (typeof registo.dataHora !== 'number' || registo.dataHora < agora) {
      continue;
    }
    if (escolhido === null || escolherNovo(registo, escolhido)) {
      escolhido = registo;
    }
  }

  return escolhido;
}

export function obterTemperaturaMinimaPrevista(previsoes, agora) {
  return procurarExtremo(
    previsoes,
    agora,
    function menorTemperatura(candidato, atual) {
      return candidato.temperatura < atual.temperatura;
    },
  );
}

export function obterTemperaturaMaximaPrevista(previsoes, agora) {
  return procurarExtremo(
    previsoes,
    agora,
    function maiorTemperatura(candidato, atual) {
      return candidato.temperatura > atual.temperatura;
    },
  );
}

export function obterHumidadeSoloMaximaPrevista(previsoes, agora) {
  return procurarExtremo(
    previsoes,
    agora,
    function maiorHumidade(candidato, atual) {
      return candidato.humidadeSolo > atual.humidadeSolo;
    },
  );
}

export function obterHumidadeSoloMinimaPrevista(previsoes, agora) {
  return procurarExtremo(
    previsoes,
    agora,
    function menorHumidade(candidato, atual) {
      return candidato.humidadeSolo < atual.humidadeSolo;
    },
  );
}

export function criarMeteorologia(params) {
  return {
    temperatura: params.temperatura,
    humidadeSolo: params.humidadeSolo,
    dataHora: params.dataHora,
  };
}

export function getTemperatura(meteo) {
  return meteo.temperatura;
}

export function setTemperatura(meteo, temperatura) {
  return { ...meteo, temperatura };
}

export function getHumidadeSolo(meteo) {
  return meteo.humidadeSolo;
}

export function setHumidadeSolo(meteo, humidadeSolo) {
  return { ...meteo, humidadeSolo };
}

export function criarMeteorologiaStore() {
  return new FluxStore(AppDispatcher, meteorologiaReducer, initialState);
}
