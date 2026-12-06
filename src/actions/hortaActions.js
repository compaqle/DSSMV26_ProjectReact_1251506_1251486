import {
  createHorta,
  deleteHorta,
  fetchHortas,
  updateHorta,
} from '../services';
import { ActionTypes } from './actionTypes';

export function abrirCriarHorta() {
  return {
    type: ActionTypes.HORTA_ABRIR_CRIAR,
  };
}

export function fecharCriarHorta() {
  return {
    type: ActionTypes.HORTA_FECHAR_CRIAR,
  };
}

export function selecionarHorta(hortaId) {
  return {
    type: ActionTypes.HORTA_SELECIONAR,
    payload: {
      hortaId: hortaId ?? null,
    },
  };
}

export function carregarHortas() {
  return async dispatch => {
    dispatch({
      type: ActionTypes.HORTA_CARREGAR,
    });

    try {
      const hortas = await fetchHortas();
      dispatch({
        type: ActionTypes.HORTA_CARREGADA,
        payload: { hortas },
      });
    } catch (error) {
      dispatch({
        type: ActionTypes.HORTA_ERRO,
        payload: {
          erro: error?.message || 'Erro ao carregar hortas.',
        },
      });
    }
  };
}

export function adicionarHorta(dadosHorta) {
  return async dispatch => {
    dispatch({
      type: ActionTypes.HORTA_CRIAR,
    });

    try {
      const horta = await createHorta(dadosHorta);
      dispatch({
        type: ActionTypes.HORTA_CRIADA,
        payload: { horta },
      });
    } catch (error) {
      dispatch({
        type: ActionTypes.HORTA_CRIAR_ERRO,
        payload: {
          erro: error?.message || 'Erro ao criar horta.',
        },
      });
    }
  };
}

export function atualizarHorta(hortaId, dadosHorta) {
  return async dispatch => {
    dispatch({
      type: ActionTypes.HORTA_ATUALIZAR,
    });

    try {
      const horta = await updateHorta(hortaId, dadosHorta);
      dispatch({
        type: ActionTypes.HORTA_ATUALIZADA,
        payload: { horta },
      });
    } catch (error) {
      dispatch({
        type: ActionTypes.HORTA_ATUALIZAR_ERRO,
        payload: {
          erro: error?.message || 'Erro ao atualizar horta.',
        },
      });
    }
  };
}

export function removerHorta(hortaId) {
  return async dispatch => {
    dispatch({
      type: ActionTypes.HORTA_REMOVER,
    });

    try {
      await deleteHorta(hortaId);
      dispatch({
        type: ActionTypes.HORTA_REMOVIDA,
        payload: { hortaId },
      });
    } catch (error) {
      dispatch({
        type: ActionTypes.HORTA_REMOVER_ERRO,
        payload: {
          erro: error?.message || 'Erro ao remover horta.',
        },
      });
    }
  };
}
