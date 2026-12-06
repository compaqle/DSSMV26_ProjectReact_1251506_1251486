import { ActionTypes, AppDispatcher, FluxStore } from '../flux';

const initialState = {
  hortas: [],
  hortaSelecionadaId: null,
  carregando: false,
  erro: null,
  aCriar: false,
  erroCriar: null,
};

function hortaReducer(state = initialState, action) {
  if (!action) {
    return state;
  }

  switch (action.type) {
    case ActionTypes.HORTA_CARREGAR:
      return {
        ...state,
        carregando: true,
        erro: null,
      };
    case ActionTypes.HORTA_CARREGADA: {
      const hortas = Array.isArray(action.hortas) ? action.hortas : [];
      const selecionadaExiste =
        state.hortaSelecionadaId !== null &&
        hortas.some(horta => horta.id === state.hortaSelecionadaId);

      return {
        ...state,
        hortas,
        hortaSelecionadaId: selecionadaExiste ? state.hortaSelecionadaId : null,
        carregando: false,
        erro: null,
      };
    }
    case ActionTypes.HORTA_ERRO:
      return {
        ...state,
        carregando: false,
        erro: action.erro || 'Erro ao carregar hortas.',
      };
    case ActionTypes.HORTA_CRIAR:
      return {
        ...state,
        aCriar: true,
        erroCriar: null,
      };
    case ActionTypes.HORTA_CRIADA: {
      const novaHorta = action.horta;
      const jaExiste =
        novaHorta?.id &&
        state.hortas.some(horta => horta.id === novaHorta.id);

      return {
        ...state,
        hortas: novaHorta && !jaExiste ? [...state.hortas, novaHorta] : state.hortas,
        aCriar: false,
        erroCriar: null,
      };
    }
    case ActionTypes.HORTA_CRIAR_ERRO:
      return {
        ...state,
        aCriar: false,
        erroCriar: action.erro || 'Erro ao criar horta.',
      };
    case ActionTypes.HORTA_SELECIONAR:
      return {
        ...state,
        hortaSelecionadaId: action.hortaId ?? null,
      };
    default:
      return state;
  }
}

export function getHortaSelecionada(state) {
  if (!state?.hortaSelecionadaId) {
    return null;
  }
  return (
    state.hortas.find(horta => horta.id === state.hortaSelecionadaId) ?? null
  );
}

export function criarHorta(params) {
  return {
    ...(params.id ? { id: params.id } : {}),
    nome: params.nome.trim(),
    ...(params.localizacao?.trim()
      ? { localizacao: params.localizacao.trim() }
      : {}),
    latitude: params.latitude,
    longitude: params.longitude,
  };
}

export function getNomeHorta(horta) {
  return horta.nome;
}

export function setNomeHorta(horta, nome) {
  return { ...horta, nome: nome.trim() };
}

export function setLocalizacaoHorta(horta, latitude, longitude, localizacao) {
  return {
    ...horta,
    latitude,
    longitude,
    ...(localizacao?.trim() ? { localizacao: localizacao.trim() } : {}),
  };
}

export const HortaStore = new FluxStore(
  AppDispatcher,
  hortaReducer,
  initialState,
);
