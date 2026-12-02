export function criarCuidadosEspecie(params = {}) {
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
