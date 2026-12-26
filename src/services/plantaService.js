import { restDbDelete, restDbGet, restDbPost } from './restDbClient';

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
    diario = [...dto.diario];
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
    diario = [...planta.diario];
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
