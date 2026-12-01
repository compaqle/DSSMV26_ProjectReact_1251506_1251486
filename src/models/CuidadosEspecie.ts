export interface CuidadosEspecie {
  minTemp: number | null;
  maxTemp: number | null;
  minEnvHumid: number | null;
  maxEnvHumid: number | null;
  minLightLux: number | null;
  maxLightLux: number | null;
  minSoilMoist: number | null;
  maxSoilMoist: number | null;
  minSoilEc: number | null;
  maxSoilEc: number | null;
  categoria: string;
  origem: string;
  imagemUrl: string;
}

export function criarCuidadosEspecie(
  params: Partial<CuidadosEspecie> = {},
): CuidadosEspecie {
  return {
    minTemp: params.minTemp ?? null,
    maxTemp: params.maxTemp ?? null,
    minEnvHumid: params.minEnvHumid ?? null,
    maxEnvHumid: params.maxEnvHumid ?? null,
    minLightLux: params.minLightLux ?? null,
    maxLightLux: params.maxLightLux ?? null,
    minSoilMoist: params.minSoilMoist ?? null,
    maxSoilMoist: params.maxSoilMoist ?? null,
    minSoilEc: params.minSoilEc ?? null,
    maxSoilEc: params.maxSoilEc ?? null,
    categoria: params.categoria?.trim() ?? '',
    origem: params.origem?.trim() ?? '',
    imagemUrl: params.imagemUrl?.trim() ?? '',
  };
}
