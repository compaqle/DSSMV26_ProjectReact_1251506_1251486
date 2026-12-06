import { ActionTypes, AppDispatcher } from '../flux';
import { fetchHortas } from '../services';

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

export function selecionarHorta(hortaId) {
  AppDispatcher.dispatch({
    type: ActionTypes.HORTA_SELECIONAR,
    hortaId,
  });
}
