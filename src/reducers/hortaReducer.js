import { ActionTypes } from '../actions/actionTypes';

export const initialState = {
  hortas: [],
  hortaSelecionadaId: null,
  aCriarHorta: false,
  carregando: false,
  erro: null,
  aCriar: false,
  erroCriar: null,
  aAtualizar: false,
  erroAtualizar: null,
  aRemover: false,
  erroRemover: null,
};

export function hortaReducer(state = initialState, action) {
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
      const hortas = Array.isArray(action.payload?.hortas)
        ? action.payload.hortas
        : [];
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
        erro: action.payload?.erro || 'Erro ao carregar hortas.',
      };
    case ActionTypes.HORTA_ABRIR_CRIAR:
      return {
        ...state,
        aCriarHorta: true,
        erroCriar: null,
      };
    case ActionTypes.HORTA_FECHAR_CRIAR:
      return {
        ...state,
        aCriarHorta: false,
        erroCriar: null,
      };
    case ActionTypes.HORTA_CRIAR:
      return {
        ...state,
        aCriar: true,
        erroCriar: null,
      };
    case ActionTypes.HORTA_CRIADA: {
      const novaHorta = action.payload?.horta;
      const jaExiste =
        novaHorta?.id &&
        state.hortas.some(horta => horta.id === novaHorta.id);

      return {
        ...state,
        hortas:
          novaHorta && !jaExiste
            ? [...state.hortas, novaHorta]
            : state.hortas,
        aCriar: false,
        erroCriar: null,
        aCriarHorta: false,
      };
    }
    case ActionTypes.HORTA_CRIAR_ERRO:
      return {
        ...state,
        aCriar: false,
        erroCriar: action.payload?.erro || 'Erro ao criar horta.',
      };
    case ActionTypes.HORTA_ATUALIZAR:
      return {
        ...state,
        aAtualizar: true,
        erroAtualizar: null,
      };
    case ActionTypes.HORTA_ATUALIZADA: {
      const hortaAtualizada = action.payload?.horta;
      return {
        ...state,
        hortas: hortaAtualizada?.id
          ? state.hortas.map(horta =>
              horta.id === hortaAtualizada.id ? hortaAtualizada : horta,
            )
          : state.hortas,
        aAtualizar: false,
        erroAtualizar: null,
      };
    }
    case ActionTypes.HORTA_ATUALIZAR_ERRO:
      return {
        ...state,
        aAtualizar: false,
        erroAtualizar: action.payload?.erro || 'Erro ao atualizar horta.',
      };
    case ActionTypes.HORTA_REMOVER:
      return {
        ...state,
        aRemover: true,
        erroRemover: null,
      };
    case ActionTypes.HORTA_REMOVIDA: {
      const hortaId = action.payload?.hortaId;
      return {
        ...state,
        hortas: state.hortas.filter(horta => horta.id !== hortaId),
        hortaSelecionadaId:
          state.hortaSelecionadaId === hortaId
            ? null
            : state.hortaSelecionadaId,
        aRemover: false,
        erroRemover: null,
      };
    }
    case ActionTypes.HORTA_REMOVER_ERRO:
      return {
        ...state,
        aRemover: false,
        erroRemover: action.payload?.erro || 'Erro ao remover horta.',
      };
    case ActionTypes.HORTA_SELECIONAR:
      return {
        ...state,
        hortaSelecionadaId: action.payload?.hortaId ?? null,
        aCriarHorta: false,
      };
    default:
      return state;
  }
}

export function selectHortaState(state) {
  return state?.horta ?? initialState;
}

export function selectHortaSelecionada(state) {
  const hortaState = selectHortaState(state);
  if (!hortaState.hortaSelecionadaId) {
    return null;
  }
  return (
    hortaState.hortas.find(
      horta => horta.id === hortaState.hortaSelecionadaId,
    ) ?? null
  );
}
