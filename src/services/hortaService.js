import { criarHorta } from '../stores/HortaStore';
import { restDbGet, restDbPost } from './restDbClient';

function toNumberOrNull(value) {
  if (value === null || value === undefined || value === '') {
    return null;
  }
  const normalized =
    typeof value === 'string' ? value.trim().replace(',', '.') : value;
  if (normalized === '') {
    return null;
  }
  const num = Number(normalized);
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

export function mapHortaToDto(horta) {
  return {
    nome: horta.nome,
    ...(horta.localizacao ? { localizacao: horta.localizacao } : {}),
    latitude: horta.latitude ?? null,
    longitude: horta.longitude ?? null,
  };
}

export async function fetchHortas() {
  const data = await restDbGet('/horta');
  if (!Array.isArray(data)) {
    return [];
  }
  return data.map(mapHortaFromDto);
}

export async function createHorta(params) {
  const novaHorta = criarHorta({
    nome: params.nome,
    localizacao: params.localizacao,
    latitude: toNumberOrNull(params.latitude),
    longitude: toNumberOrNull(params.longitude),
  });

  const created = await restDbPost('/horta', mapHortaToDto(novaHorta));
  if (created && typeof created === 'object') {
    return mapHortaFromDto(created);
  }
  return novaHorta;
}
