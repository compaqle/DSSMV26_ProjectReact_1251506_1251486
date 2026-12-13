import { criarAvisoStore } from './AvisoStore';
import { criarEspecieStore } from './EspecieStore';
import { criarHortaStore } from './HortaStore';
import { criarMeteorologiaStore } from './MeteorologiaStore';
import { criarPlantaStore } from './PlantaStore';

export * from './HortaStore';
export * from './PlantaStore';
export * from './EspecieStore';
export * from './MeteorologiaStore';
export * from './AvisoStore';


let stores = null;

export function iniciarStores() {
  if (stores !== null) {
    return stores;
  }

  stores = {
    horta: criarHortaStore(),
    planta: criarPlantaStore(),
    especie: criarEspecieStore(),
    meteorologia: criarMeteorologiaStore(),
    aviso: criarAvisoStore(),
  };

  return stores;
}

export function getStores() {
  if (stores === null) {
    throw new Error(
      'Os stores ainda não foram criados: chama iniciarStores() antes de renderizar a app.',
    );
  }

  return stores;
}
