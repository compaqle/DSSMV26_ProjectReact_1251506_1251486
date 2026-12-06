import { ActionTypes, AppDispatcher } from '../flux';
import { createHorta, fetchHortas } from '../services';

export async function carregarHortas() {
  AppDispatcher.dispatch({
    type: ActionTypes.HORTA_CARREGAR,
  });

  try {
    const hortas = await fetchHortas();
    AppDispatcher.dispatch({
      type: ActionTypes.HORTA_CARREGADA,
      hortas,
    });
  } catch (error) {
    AppDispatcher.dispatch({
      type: ActionTypes.HORTA_ERRO,
      erro: error?.message || 'Erro ao carregar hortas.',
    });
  }
}

export async function adicionarHorta(dadosHorta) {
  AppDispatcher.dispatch({
    type: ActionTypes.HORTA_CRIAR,
  });

  try {
    const horta = await createHorta(dadosHorta);
    AppDispatcher.dispatch({
      type: ActionTypes.HORTA_CRIADA,
      horta,
    });
    return true;
  } catch (error) {
    AppDispatcher.dispatch({
      type: ActionTypes.HORTA_CRIAR_ERRO,
      erro: error?.message || 'Erro ao criar horta.',
    });
    return false;
  }
}

export function selecionarHorta(hortaId) {
  AppDispatcher.dispatch({
    type: ActionTypes.HORTA_SELECIONAR,
    hortaId,
  });
}
