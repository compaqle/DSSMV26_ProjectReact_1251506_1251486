import { PermissionsAndroid } from 'react-native';
import Geolocation from '@react-native-community/geolocation';

export async function pedirPermissaoLocalizacao() {
  const resultado = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    {
      title: 'Permissão de localização',
      message: 'Precisamos da tua localização para preencher as coordenadas da horta.',
      buttonPositive: 'Permitir',
      buttonNegative: 'Cancelar',
    },
  );
  return resultado === PermissionsAndroid.RESULTS.GRANTED;
}

export async function obterCoordenadas() {
  const temPermissao = await pedirPermissaoLocalizacao();
  if (!temPermissao) {
    throw new Error('Permissão de localização recusada.');
  }

  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      (posicao) => {
        resolve({
          latitude: posicao.coords.latitude,
          longitude: posicao.coords.longitude,
        });
      },
      (erro) => {
        if (erro.code === 1) {
          reject(new Error('Permissão de localização recusada.'));
        } else if (erro.code === 3) {
          reject(new Error('A localização demorou demasiado tempo. Tenta novamente.'));
        } else {
          reject(new Error('Não foi possível obter a localização. Verifica se o GPS está ligado.'));
        }
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 },
    );
  });
}
