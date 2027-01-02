import { ActionTypes, AppDispatcher } from '../src/flux';
import { criarPlantaStore, getDiarioOrdenado } from '../src/stores/PlantaStore';
import { mapPlantaFromDto, mapPlantaToDto } from '../src/services/plantaService';

describe('Diário da Planta — PlantaStore e plantaService', function testarDiario() {
  test('adiciona e remove registos de forma imutável na PlantaStore', function testarFluxoStore() {
    const store = criarPlantaStore();

    const plantaInicial = {
      id: 'p1',
      hortaId: 'h1',
      nome: 'Tomate',
      especie: 'Lycopersicon esculentum',
      pid: 'lycopersicon esculentum',
      ultimaRega: 0,
      diario: [],
    };

    AppDispatcher.dispatch({
      type: ActionTypes.PLANTA_CARREGADA,
      hortaId: 'h1',
      plantas: [plantaInicial],
    });

    AppDispatcher.dispatch({ type: ActionTypes.REGISTO_ADICIONAR });
    expect(store.getState().aAtualizarDiario).toBe(true);
    expect(store.getState().erroRegisto).toBeNull();

    const registo1 = {
      texto: 'Cresceu 2cm',
      dataHora: 1700000000000,
      fotoBase64: 'abc123',
    };
    const plantaComRegisto = { ...plantaInicial, diario: [registo1] };

    AppDispatcher.dispatch({
      type: ActionTypes.REGISTO_ADICIONADO,
      planta: plantaComRegisto,
    });

    expect(store.getState().aAtualizarDiario).toBe(false);
    expect(store.getState().plantas[0].diario).toHaveLength(1);
    expect(store.getState().plantas[0].diario[0].texto).toBe('Cresceu 2cm');

    AppDispatcher.dispatch({ type: ActionTypes.REGISTO_REMOVER });
    expect(store.getState().aAtualizarDiario).toBe(true);

    AppDispatcher.dispatch({
      type: ActionTypes.REGISTO_REMOVIDO,
      planta: { ...plantaInicial, diario: [] },
    });

    expect(store.getState().aAtualizarDiario).toBe(false);
    expect(store.getState().plantas[0].diario).toHaveLength(0);
  });

  test('regista a rega atualizando ultimaRega e o diário na PlantaStore', function testarRegaStore() {
    const store = criarPlantaStore();

    const plantaInicial = {
      id: 'p1',
      hortaId: 'h1',
      nome: 'Tomate',
      especie: 'Lycopersicon esculentum',
      pid: 'lycopersicon esculentum',
      ultimaRega: 0,
      diario: [],
    };

    AppDispatcher.dispatch({
      type: ActionTypes.PLANTA_CARREGADA,
      hortaId: 'h1',
      plantas: [plantaInicial],
    });

    AppDispatcher.dispatch({ type: ActionTypes.PLANTA_REGAR });
    expect(store.getState().aAtualizarDiario).toBe(true);
    expect(store.getState().erroRegisto).toBeNull();

    const agora = 1700000500000;
    const plantaRegada = {
      ...plantaInicial,
      ultimaRega: agora,
      diario: [{ texto: 'Planta regada', dataHora: agora, fotoBase64: '' }],
    };

    AppDispatcher.dispatch({
      type: ActionTypes.PLANTA_REGADA,
      planta: plantaRegada,
    });

    expect(store.getState().aAtualizarDiario).toBe(false);
    expect(store.getState().plantas[0].ultimaRega).toBe(agora);
    expect(store.getState().plantas[0].diario).toHaveLength(1);
    expect(store.getState().plantas[0].diario[0].texto).toBe('Planta regada');
  });

  test('guarda e limpa erros de registo e câmara na PlantaStore', function testarErros() {
    const store = criarPlantaStore();

    AppDispatcher.dispatch({
      type: ActionTypes.REGISTO_ERRO,
      erro: 'Permissão da câmara recusada.',
    });
    expect(store.getState().aAtualizarDiario).toBe(false);
    expect(store.getState().erroRegisto).toBe('Permissão da câmara recusada.');

    AppDispatcher.dispatch({ type: ActionTypes.REGISTO_LIMPAR_ERRO });
    expect(store.getState().erroRegisto).toBeNull();
  });

  test('getDiarioOrdenado ordena do mais recente para o mais antigo sem mutar', function testarOrdenacao() {
    const antigo = { texto: 'Antigo', dataHora: 1000, fotoBase64: '' };
    const recente = { texto: 'Recente', dataHora: 2000, fotoBase64: '' };
    const planta = { diario: [antigo, recente] };

    const ordenado = getDiarioOrdenado(planta);

    expect(ordenado[0].texto).toBe('Recente');
    expect(ordenado[1].texto).toBe('Antigo');
    expect(planta.diario[0].texto).toBe('Antigo');
  });

  test('mapPlantaFromDto e mapPlantaToDto normalizam o diário', function testarMapeamento() {
    const planta = mapPlantaFromDto({
      _id: 'p1',
      hortaId: 'h1',
      nome: 'Tomate',
      especie: 'Lycopersicon esculentum',
      diario: [
        { texto: '  Nota 1  ', dataHora: 1700000001000, fotoBase64: 'xyz' },
        { texto: '', dataHora: 1700000002000, fotoBase64: '' },
      ],
    });

    expect(planta.diario).toHaveLength(1);
    expect(planta.diario[0]).toEqual({
      id: null,
      texto: 'Nota 1',
      dataHora: 1700000001000,
      fotoBase64: 'xyz',
    });

    const dto = mapPlantaToDto(planta);
    expect(dto.diario).toEqual([
      { texto: 'Nota 1', dataHora: 1700000001000, fotoBase64: 'xyz' },
    ]);
  });
});
