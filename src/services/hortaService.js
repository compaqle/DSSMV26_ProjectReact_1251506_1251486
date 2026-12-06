import { criarHorta } from '../stores/HortaStore';
import { restDbGet } from './restDbClient';

function toNumberOrNull(value) {
  if (value === null || value === undefined || value === '') {
    return null;
  }
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

export function mapHortaFromDto(dto) {
  return criarHorta({
    id: dto._id ?? dto.id,
    nome: dto.nome ?? 'Horta sem nome',
    localizacao: dto.localizacao ?? '',
    latitude: toNumberOrNull(dto.latitude),
    longitude: toNumberOrNull(dto.longitude),
  });
}

export async function fetchHortas() {
  const data = await restDbGet('/horta');
  if (!Array.isArray(data)) {
    return [];
  }
  return data.map(mapHortaFromDto);
}
