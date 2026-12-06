export function criarMeteorologia(params) {
  return {
    temperatura: params.temperatura,
    humidadeSolo: params.humidadeSolo,
    dataHora: params.dataHora,
  };
}

export function getTemperatura(meteo) {
  return meteo.temperatura;
}

export function setTemperatura(meteo, temperatura) {
  return { ...meteo, temperatura };
}

export function getHumidadeSolo(meteo) {
  return meteo.humidadeSolo;
}

export function setHumidadeSolo(meteo, humidadeSolo) {
  return { ...meteo, humidadeSolo };
}
