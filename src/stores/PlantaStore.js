import { ActionTypes, AppDispatcher, FluxStore } from '../flux';

const initialState = {
  plantas: [],
  plantaSelecionadaId: null,
  carregando: false,
  erro: null,
  aCriar: false,
  erroCriar: null,
  aRemover: false,
  erroRemover: null,
  aAtualizarDiario: false,
  erroRegisto: null,
};

function mensagemDeErro(erroRecebido, mensagemPorOmissao) {
  if (typeof erroRecebido === 'string' && erroRecebido !== '') {
    return erroRecebido;
  }
  return mensagemPorOmissao;
}

function existePlanta(plantas, plantaId) {
  return plantas.some(function mesmaPlanta(planta) {
    return planta.id === plantaId;
  });
}

function substituirPlanta(plantas, plantaAtualizada) {
  if (plantaAtualizada === null || plantaAtualizada === undefined) {
    return plantas;
  }

  return plantas.map(function atualizarSeMesma(planta) {
    if (planta.id === plantaAtualizada.id) {
      return plantaAtualizada;
    }
    return planta;
  });
}

function plantaReducer(state = initialState, action) {
  if (!action) {
    return state;
  }

  switch (action.type) {
    case ActionTypes.PLANTA_CARREGAR:
      return {
        ...state,
        carregando: true,
        erro: null,
      };
    case ActionTypes.PLANTA_CARREGADA: {
      let novasPlantas = [];
      if (Array.isArray(action.plantas)) {
        novasPlantas = action.plantas;
      }

      let plantas = novasPlantas;
      if (action.hortaId !== null && action.hortaId !== undefined) {
        const plantasDeOutrasHortas = state.plantas.filter(
          function deOutraHorta(planta) {
            return planta.hortaId !== action.hortaId;
          },
        );
        plantas = [...plantasDeOutrasHortas, ...novasPlantas];
      }

      let plantaSelecionadaId = null;
      if (
        state.plantaSelecionadaId !== null &&
        existePlanta(plantas, state.plantaSelecionadaId)
      ) {
        plantaSelecionadaId = state.plantaSelecionadaId;
      }

      return {
        ...state,
        plantas,
        plantaSelecionadaId,
        carregando: false,
        erro: null,
      };
    }
    case ActionTypes.PLANTA_ERRO:
      return {
        ...state,
        carregando: false,
        erro: mensagemDeErro(action.erro, 'Erro ao carregar as plantas.'),
      };
    case ActionTypes.PLANTA_CRIAR:
      return {
        ...state,
        aCriar: true,
        erroCriar: null,
      };
    case ActionTypes.PLANTA_CRIADA: {
      const novaPlanta = action.planta;
      let plantas = state.plantas;

      if (
        novaPlanta !== null &&
        novaPlanta !== undefined &&
        !existePlanta(state.plantas, novaPlanta.id)
      ) {
        plantas = [...state.plantas, novaPlanta];
      }

      return {
        ...state,
        plantas,
        aCriar: false,
        erroCriar: null,
      };
    }
    case ActionTypes.PLANTA_CRIAR_ERRO:
      return {
        ...state,
        aCriar: false,
        erroCriar: mensagemDeErro(action.erro, 'Erro ao criar a planta.'),
      };
    case ActionTypes.PLANTA_SELECIONAR: {
      let plantaId = action.plantaId;
      if (plantaId === undefined) {
        plantaId = null;
      }

      return {
        ...state,
        plantaSelecionadaId: plantaId,
        erroRemover: null,
        erroRegisto: null,
      };
    }
    case ActionTypes.PLANTA_REMOVER:
      return {
        ...state,
        aRemover: true,
        erroRemover: null,
      };
    case ActionTypes.PLANTA_REMOVIDA: {
      const plantasRestantes = state.plantas.filter(function outraPlanta(
        planta,
      ) {
        return planta.id !== action.plantaId;
      });

      let plantaSelecionadaId = state.plantaSelecionadaId;
      if (plantaSelecionadaId === action.plantaId) {
        plantaSelecionadaId = null;
      }

      return {
        ...state,
        plantas: plantasRestantes,
        plantaSelecionadaId,
        aRemover: false,
        erroRemover: null,
      };
    }
    case ActionTypes.PLANTA_REMOVER_ERRO:
      return {
        ...state,
        aRemover: false,
        erroRemover: mensagemDeErro(
          action.erro,
          'Não foi possível apagar a planta.',
        ),
      };
    case ActionTypes.PLANTA_LIMPAR_FORMULARIO:
      return {
        ...state,
        erroCriar: null,
      };
    case ActionTypes.PLANTA_REGAR:
    case ActionTypes.REGISTO_ADICIONAR:
    case ActionTypes.REGISTO_REMOVER:
      return {
        ...state,
        aAtualizarDiario: true,
        erroRegisto: null,
      };
    case ActionTypes.PLANTA_REGADA:
    case ActionTypes.REGISTO_ADICIONADO:
    case ActionTypes.REGISTO_REMOVIDO:
      return {
        ...state,
        plantas: substituirPlanta(state.plantas, action.planta),
        aAtualizarDiario: false,
        erroRegisto: null,
      };
    case ActionTypes.REGISTO_ERRO:
      return {
        ...state,
        aAtualizarDiario: false,
        erroRegisto: mensagemDeErro(
          action.erro,
          'Erro ao atualizar o diário da planta.',
        ),
      };
    case ActionTypes.REGISTO_LIMPAR_ERRO:
      return {
        ...state,
        erroRegisto: null,
      };
    default:
      return state;
  }
}

export function getPlantasDaHorta(state, hortaId) {
  if (hortaId === null || hortaId === undefined) {
    return [];
  }

  return state.plantas.filter(function mesmaHorta(planta) {
    return planta.hortaId === hortaId;
  });
}

export function getPlantaSelecionada(state) {
  if (
    state.plantaSelecionadaId === null ||
    state.plantaSelecionadaId === undefined
  ) {
    return null;
  }

  const planta = state.plantas.find(function mesmaPlanta(item) {
    return item.id === state.plantaSelecionadaId;
  });

  if (planta === undefined) {
    return null;
  }

  return planta;
}

function dataHoraOuZero(registo) {
  if (typeof registo.dataHora === 'number' && Number.isFinite(registo.dataHora)) {
    return registo.dataHora;
  }

  return 0;
}

export function getDiarioOrdenado(planta) {
  if (!planta || !Array.isArray(planta.diario)) {
    return [];
  }

  return [...planta.diario].sort(function maisRecentePrimeiro(a, b) {
    return dataHoraOuZero(b) - dataHoraOuZero(a);
  });
}

export function getTotalPlantas(state) {
  if (!Array.isArray(state.plantas)) {
    return 0;
  }

  return state.plantas.length;
}

export function criarPlantaStore() {
  return new FluxStore(AppDispatcher, plantaReducer, initialState);
}
