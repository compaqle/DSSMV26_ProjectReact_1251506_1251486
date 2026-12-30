import {
  restDbDelete,
  restDbGet,
  restDbPost,
  restDbPut,
} from './restDbClient';

function toNumberOuZero(value) {
  if (value === null || value === undefined) {
    return 0;
  }

  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }

  return 0;
}

function toTextOrNull(value) {
  if (typeof value !== 'string') {
    return null;
  }

  const texto = value.trim();
  if (texto === '') {
    return null;
  }

  return texto;
}

function toIdOuNulo(dto) {
  if (dto._id !== null && dto._id !== undefined) {
    return dto._id;
  }
  if (dto.id !== null && dto.id !== undefined) {
    return dto.id;
  }
  return null;
}

function mapRegistoDiarioFromDto(dto) {
  if (!dto) {
    return null;
  }

  const texto = (dto.texto || '').trim();
  const fotoBase64 = dto.fotoBase64 || '';

  if (texto === '' && fotoBase64 === '') {
    return null;
  }

  return {
    id: toIdOuNulo(dto),
    texto,
    dataHora: toNumberOuZero(dto.dataHora),
    fotoBase64,
  };
}

function mapRegistoDiarioToDto(registo) {
  return {
    texto: (registo.texto || '').trim(),
    dataHora: toNumberOuZero(registo.dataHora),
    fotoBase64: registo.fotoBase64 || '',
  };
}

export function mapPlantaFromDto(dto) {
  let nome = toTextOrNull(dto.nome);
  if (nome === null) {
    nome = 'Planta sem nome';
  }

  let especie = toTextOrNull(dto.especie);
  if (especie === null) {
    especie = 'Espécie desconhecida';
  }

  let diario = [];
  if (Array.isArray(dto.diario)) {
    diario = dto.diario
      .map(function mapearRegisto(item) {
        return mapRegistoDiarioFromDto(item);
      })
      .filter(function registoValido(item) {
        return item !== null;
      });
  }

  return {
    id: toIdOuNulo(dto),
    hortaId: toTextOrNull(dto.hortaId),
    nome,
    especie,
    pid: toTextOrNull(dto.pid),
    ultimaRega: toNumberOuZero(dto.ultimaRega),
    diario,
  };
}

export function mapPlantaToDto(planta) {
  let diario = [];
  if (Array.isArray(planta.diario)) {
    diario = planta.diario
      .filter(function registoExistente(item) {
        return item !== null && item !== undefined && typeof item === 'object';
      })
      .map(function mapearRegisto(item) {
        return mapRegistoDiarioToDto(item);
      });
  }

  const dto = {
    nome: planta.nome,
    especie: planta.especie,
    hortaId: planta.hortaId,
    ultimaRega: toNumberOuZero(planta.ultimaRega),
    diario,
  };

  const pid = toTextOrNull(planta.pid);
  if (pid !== null) {
    dto.pid = pid;
  }

  return dto;
}

export async function fetchPlantas(hortaId) {
  if (hortaId === null || hortaId === undefined || hortaId === '') {
    return [];
  }

  const query = JSON.stringify({ hortaId });
  const data = await restDbGet(`/planta?q=${encodeURIComponent(query)}`);

  if (!Array.isArray(data)) {
    return [];
  }

  /* exemplo do que é retornado pelo fetchPlantas
  [
    {
      id: '67b2c4a1',
      hortaId: '67a1f3b2',
      nome: 'Manjericão',
      especie: 'Ocimum basilicum',
      pid: 'ocimum basilicum',
      ultimaRega: 1735500000000,
      diario: [
        {
          id: 'reg-1',
          data: 1735500000000,
          nota: 'Folhas novas a crescer',
          fotoBase64: null,
        },
      ],
    },
  ]
  */
  return data.map(function mapear(dto) {
    return mapPlantaFromDto(dto);
  });
}

export async function createPlanta(params) {
  const dto = mapPlantaToDto(params);
  const created = await restDbPost('/planta', dto);

  if (created !== null && typeof created === 'object') {
    return mapPlantaFromDto(created);
  }

  return mapPlantaFromDto(dto);
}

export async function updatePlanta(planta) {
  if (!planta || !planta.id) {
    throw new Error('Identificador da planta em falta.');
  }

  const idLimpo = String(planta.id).trim();
  const dto = mapPlantaToDto(planta);
  const updated = await restDbPut(`/planta/${encodeURIComponent(idLimpo)}`, dto);

  if (updated && typeof updated === 'object') {
    return mapPlantaFromDto(updated);
  }

  return mapPlantaFromDto({ ...dto, _id: idLimpo });
}

export async function deletePlanta(plantaId) {
  if (plantaId === null || plantaId === undefined) {
    throw new Error('Identificador da planta em falta.');
  }

  const idLimpo = String(plantaId).trim();
  if (idLimpo === '') {
    throw new Error('Identificador da planta em falta.');
  }

  const idCodificado = encodeURIComponent(idLimpo);
  await restDbDelete(`/planta/${idCodificado}`);
}
