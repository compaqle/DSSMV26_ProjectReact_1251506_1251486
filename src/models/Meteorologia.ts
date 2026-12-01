export interface Meteorologia {
  temperatura: number;
  humidadeSolo: number;
  dataHora: number;
}

export function criarMeteorologia(params: {
  temperatura: number;
  humidadeSolo: number;
  dataHora: number;
}): Meteorologia {
  return {
    temperatura: params.temperatura,
    humidadeSolo: params.humidadeSolo,
    dataHora: params.dataHora,
  };
}

export function getTemperatura(meteo: Meteorologia): number {
  return meteo.temperatura;
}

export function setTemperatura(
  meteo: Meteorologia,
  temperatura: number,
): Meteorologia {
  return { ...meteo, temperatura };
}

export function getHumidadeSolo(meteo: Meteorologia): number {
  return meteo.humidadeSolo;
}

export function setHumidadeSolo(
  meteo: Meteorologia,
  humidadeSolo: number,
): Meteorologia {
  return { ...meteo, humidadeSolo };
}
