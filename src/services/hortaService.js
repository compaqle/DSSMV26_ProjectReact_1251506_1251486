import { restDbGet, restDbPost } from './restDbClient';

function toNumberOrNull(value) {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  let normalizado = value;
  if (typeof value === 'string') {
    normalizado = value.trim().replace(',', '.');
  }

  if (normalizado === '') {
    return null;
  }

  const numero = Number(normalizado);
  if (!Number.isFinite(numero)) {
    return null;
  }

  return numero;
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

export function mapHortaFromDto(dto) {
  let nome = toTextOrNull(dto.nome);
  if (nome === null) {
    nome = 'Horta sem nome';
  }

  return {
    id: toIdOuNulo(dto),
    nome,
    localizacao: toTextOrNull(dto.localizacao),
    latitude: toNumberOrNull(dto.latitude),
    longitude: toNumberOrNull(dto.longitude),
  };
}

export function mapHortaToDto(horta) {
  const dto = {
    nome: horta.nome,
    latitude: toNumberOrNull(horta.latitude),
    longitude: toNumberOrNull(horta.longitude),
  };

  const localizacao = toTextOrNull(horta.localizacao);
  if (localizacao !== null) {
    dto.localizacao = localizacao;
  }

  return dto;
}

export async function fetchHortas() {
  const data = await restDbGet('/horta');

  if (!Array.isArray(data)) {
    return [];
  }
/* exemplo do que é retornado pelo data.map(mapHortaFromDto)
[
  {
    id: '67a1f3b2',
    nome: 'Horta Sul',
    localizacao: 'Quintal',
    latitude: 41.15,
    longitude: -8.61,
  },
  {
    id: '67a1f9d8',
    nome: 'Varanda',
    localizacao: 'Casa',
    latitude: 41.17,
    longitude: -8.60,
  },
]
*/
  return data.map(mapHortaFromDto);
}

export async function createHorta(params) {
  const dto = mapHortaToDto(params);
  const created = await restDbPost('/horta', dto);

  if (created !== null && typeof created === 'object') {
    return mapHortaFromDto(created);
  }

  return mapHortaFromDto(dto);
}
