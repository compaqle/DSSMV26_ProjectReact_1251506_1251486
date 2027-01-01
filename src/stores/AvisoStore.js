import { ActionTypes, AppDispatcher, FluxStore } from '../flux';
import {
  obterHumidadeSoloMaximaPrevista,
  obterHumidadeSoloMinimaPrevista,
  obterTemperaturaMaximaPrevista,
  obterTemperaturaMinimaPrevista,
} from './MeteorologiaStore';

export const TiposAviso = Object.freeze({
  TEMPERATURA_BAIXA: 'TEMPERATURA_BAIXA',
  TEMPERATURA_ALTA: 'TEMPERATURA_ALTA',
  HUMIDADE_SOLO_ALTA: 'HUMIDADE_SOLO_ALTA',
  HUMIDADE_SOLO_BAIXA: 'HUMIDADE_SOLO_BAIXA',
});

const initialState = {
  avisos: [],
  tiposSelecionados: [],
  carregando: false,
  erro: null,
  ultimaAtualizacao: null,
  hortasSemCoordenadas: 0,
};

function tipoAvisoValido(tipo) {
  if (typeof tipo !== 'string') {
    return false;
  }

  return (
    tipo === TiposAviso.TEMPERATURA_BAIXA ||
    tipo === TiposAviso.TEMPERATURA_ALTA ||
    tipo === TiposAviso.HUMIDADE_SOLO_ALTA ||
    tipo === TiposAviso.HUMIDADE_SOLO_BAIXA
  );
}

function mensagemDeErro(erroRecebido, mensagemPorOmissao) {
  if (typeof erroRecebido === 'string' && erroRecebido !== '') {
    return erroRecebido;
  }
  return mensagemPorOmissao;
}

function textoOuVazio(valor) {
  if (typeof valor !== 'string') {
    return '';
  }
  return valor.trim();
}

export function criarAviso(params) {
  let plantaId = null;
  if (params.plantaId !== null && params.plantaId !== undefined) {
    plantaId = params.plantaId;
  }
  let hortaId = null;
  if (params.hortaId !== null && params.hortaId !== undefined) {
    hortaId = params.hortaId;
  }

  /* exemplo do que é retornado pelo criarAviso (um aviso que aparece no ecra de avisos)
  {
    id: '67a1f3b2:67b2c4a1:TEMPERATURA_BAIXA',
    plantaId: '67b2c4a1',
    hortaId: '67a1f3b2',
    nomeHorta: 'Horta Sul',
    nomePlanta: 'Manjericão',
    tipo: 'TEMPERATURA_BAIXA',
    mensagem: 'Temperatura prevista abaixo do mínimo (10°C).',
    dataHora: 1735516800000,
  }
  */
  return {
    id: `${String(hortaId)}:${String(plantaId)}:${String(params.tipo)}`,
    plantaId,
    hortaId,
    nomeHorta: textoOuVazio(params.nomeHorta),
    nomePlanta: textoOuVazio(params.nomePlanta),
    tipo: params.tipo,
    mensagem: textoOuVazio(params.mensagem),
    dataHora: params.dataHora,
  };
}

function adicionarAviso(avisos, contexto, registo, tipo, mensagem) {
  const aviso = criarAviso({
    plantaId: contexto.plantaId,
    hortaId: contexto.hortaId,
    nomeHorta: contexto.nomeHorta,
    nomePlanta: contexto.nomePlanta,
    tipo,
    mensagem,
    dataHora: registo.dataHora,
  });
  return [...avisos, aviso];
}

export function gerarAvisosPlanta(planta, horta, cuidados, previsoes, agora) {
  if (
    planta === null ||
    planta === undefined ||
    cuidados === null ||
    cuidados === undefined ||
    !Array.isArray(previsoes) ||
    previsoes.length === 0
  ) {
    return [];
  }

  let hortaId = planta.hortaId;
  let nomeHorta = '';
  if (horta !== null && horta !== undefined) {
    hortaId = horta.id;
    nomeHorta = textoOuVazio(horta.nome);
  }
  const contexto = {
    plantaId: planta.id,
    hortaId,
    nomeHorta,
    nomePlanta: planta.nome,
  };

  let avisos = [];
  const registoMin = obterTemperaturaMinimaPrevista(previsoes, agora);
  if (
    registoMin !== null &&
    typeof cuidados.minTemp === 'number' &&
    registoMin.temperatura < cuidados.minTemp
  ) {
    const temp = registoMin.temperatura.toFixed(1);
    const msg = `Frio previsto (${temp} °C, Mín: ${cuidados.minTemp} °C).`;
    avisos = adicionarAviso(
      avisos,
      contexto,
      registoMin,
      TiposAviso.TEMPERATURA_BAIXA,
      msg,
    );
  }

  const registoMax = obterTemperaturaMaximaPrevista(previsoes, agora);
  if (
    registoMax !== null &&
    typeof cuidados.maxTemp === 'number' &&
    registoMax.temperatura > cuidados.maxTemp
  ) {
    const temp = registoMax.temperatura.toFixed(1);
    const msg = `Calor previsto (${temp} °C, Máx: ${cuidados.maxTemp} °C).`;
    avisos = adicionarAviso(
      avisos,
      contexto,
      registoMax,
      TiposAviso.TEMPERATURA_ALTA,
      msg,
    );
  }

  const registoHumido = obterHumidadeSoloMaximaPrevista(previsoes, agora);
  if (
    registoHumido !== null &&
    typeof cuidados.maxSoilMoist === 'number' &&
    registoHumido.humidadeSolo > cuidados.maxSoilMoist
  ) {
    const hum = registoHumido.humidadeSolo.toFixed(1);
    const msg = `Solo encharcado previsto (${hum} %, Máx: ${cuidados.maxSoilMoist} %).`;
    avisos = adicionarAviso(
      avisos,
      contexto,
      registoHumido,
      TiposAviso.HUMIDADE_SOLO_ALTA,
      msg,
    );
  }

  const registoSeco = obterHumidadeSoloMinimaPrevista(previsoes, agora);
  if (
    registoSeco !== null &&
    typeof cuidados.minSoilMoist === 'number' &&
    registoSeco.humidadeSolo < cuidados.minSoilMoist
  ) {
    const hum = registoSeco.humidadeSolo.toFixed(1);
    const msg = `Solo seco previsto (${hum} %, Mín: ${cuidados.minSoilMoist} %).`;
    avisos = adicionarAviso(
      avisos,
      contexto,
      registoSeco,
      TiposAviso.HUMIDADE_SOLO_BAIXA,
      msg,
    );
  }

  return avisos;
}

export function gerarAvisosDeAvaliacoes(avaliacoes, agora) {
  if (!Array.isArray(avaliacoes)) {
    return [];
  }

  let todos = [];
  for (let i = 0; i < avaliacoes.length; i += 1) {
    const item = avaliacoes[i];
    if (item === null || item === undefined) {
      continue;
    }
    const listaPlanta = gerarAvisosPlanta(
      item.planta,
      item.horta,
      item.cuidados,
      item.previsoes,
      agora,
    );
    todos = [...todos, ...listaPlanta];
  }

  return [...todos].sort(function ordenarPorData(a, b) {
    return a.dataHora - b.dataHora;
  });
}

function avisoReducer(state = initialState, action) {
  if (!action) {
    return state;
  }

  switch (action.type) {
    case ActionTypes.AVISO_CARREGAR:
      return { ...state, carregando: true, erro: null };
    case ActionTypes.AVISO_CARREGADO: {
      let avisos = [];
      if (Array.isArray(action.avisos)) {
        avisos = [...action.avisos];
      } else if (Array.isArray(action.avaliacoes)) {
        avisos = gerarAvisosDeAvaliacoes(action.avaliacoes, action.agora);
      }

      let ultimaAtualizacao = null;
      if (typeof action.agora === 'number') {
        ultimaAtualizacao = action.agora;
      }

      let hortasSemCoordenadas = 0;
      if (typeof action.hortasSemCoordenadas === 'number') {
        hortasSemCoordenadas = action.hortasSemCoordenadas;
      }

      return {
        ...state,
        avisos,
        carregando: false,
        erro: null,
        ultimaAtualizacao,
        hortasSemCoordenadas,
      };
    }
    case ActionTypes.AVISO_ERRO:
      return {
        ...state,
        carregando: false,
        erro: mensagemDeErro(
          action.erro,
          'Não foi possível verificar os avisos meteorológicos.',
        ),
      };
    case ActionTypes.AVISO_ALTERNAR_FILTRO_TIPO: {
      if (!tipoAvisoValido(action.tipo)) {
        return state;
      }

      const jaSelecionado = state.tiposSelecionados.includes(action.tipo);
      if (jaSelecionado) {
        const restantes = state.tiposSelecionados.filter(
          function manterOutroTipo(item) {
            return item !== action.tipo;
          },
        );
        return {
          ...state,
          tiposSelecionados: restantes,
        };
      }

      return {
        ...state,
        tiposSelecionados: [...state.tiposSelecionados, action.tipo],
      };
    }
    case ActionTypes.AVISO_LIMPAR_FILTROS: {
      if (state.tiposSelecionados.length === 0) {
        return state;
      }

      return {
        ...state,
        tiposSelecionados: [],
      };
    }
    default:
      return state;
  }
}

export function getAvisosFiltrados(state) {
  if (state === null || state === undefined || !Array.isArray(state.avisos)) {
    return [];
  }

  const tiposSelecionados = state.tiposSelecionados;
  if (!Array.isArray(tiposSelecionados) || tiposSelecionados.length === 0) {
    return state.avisos;
  }

  return state.avisos.filter(function pertenceAosTipos(aviso) {
    if (aviso === null || aviso === undefined) {
      return false;
    }

    return tiposSelecionados.includes(aviso.tipo);
  });
}

export function contarAvisosPorTipo(avisos) {
  const contagens = {
    [TiposAviso.TEMPERATURA_BAIXA]: 0,
    [TiposAviso.TEMPERATURA_ALTA]: 0,
    [TiposAviso.HUMIDADE_SOLO_ALTA]: 0,
    [TiposAviso.HUMIDADE_SOLO_BAIXA]: 0,
  };

  if (!Array.isArray(avisos)) {
    return contagens;
  }

  for (let i = 0; i < avisos.length; i += 1) {
    const aviso = avisos[i];
    if (aviso !== null && aviso !== undefined && tipoAvisoValido(aviso.tipo)) {
      contagens[aviso.tipo] += 1;
    }
  }

  return contagens;
}

export function criarAvisoStore() {
  return new FluxStore(AppDispatcher, avisoReducer, initialState);
}
