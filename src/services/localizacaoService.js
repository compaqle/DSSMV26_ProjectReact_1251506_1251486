import { PermissionsAndroid } from 'react-native';
import Geolocation from '@react-native-community/geolocation';

const TEMPO_MAXIMO_GPS_MS = 12000;
const TEMPO_MAXIMO_REDE_MS = 20000;
const IDADE_MAXIMA_CACHE_MS = 600000;
const ERRO_PERMISSAO = 'Permissão de localização recusada.';
const ERRO_GENERICO =
  'Não foi possível obter a localização. Verifica se o GPS está ligado.';

function ePermissaoRecusada(erro) {
  return erro !== null && erro !== undefined && erro.code === 1;
}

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

function obterPosicao(opcoes) {
  return new Promise(function criarPedido(resolve, reject) {
    Geolocation.getCurrentPosition(
      function posicaoObtida(posicao) {
        resolve({
          latitude: posicao.coords.latitude,
          longitude: posicao.coords.longitude,
        });
      },
      function falhaObtida(erro) {
        reject(erro);
      },
      opcoes,
    );
  });
}

function mensagemDeFalha(erroRede) {
  if (ePermissaoRecusada(erroRede)) {
    return ERRO_PERMISSAO;
  }
  if (erroRede !== null && erroRede !== undefined && erroRede.code === 3) {
    return 'A localização demorou demasiado tempo. Tenta novamente ou escreve as coordenadas.';
  }
  return ERRO_GENERICO;
}

export async function obterCoordenadas() {
  const temPermissao = await pedirPermissaoLocalizacao();
  if (!temPermissao) {
    throw new Error(ERRO_PERMISSAO);
  }

  /* exemplo do que é retornado pelo obterCoordenadas quando corre bem
  {
    latitude: 41.157944,
    longitude: -8.629105,
  }
  */
  try {
    return await obterPosicao({
      enableHighAccuracy: true,
      timeout: TEMPO_MAXIMO_GPS_MS,
      maximumAge: 0,
    });
  } catch (erroGps) {
    if (ePermissaoRecusada(erroGps)) {
      throw new Error(ERRO_PERMISSAO);
    }
  }

  try {
    return await obterPosicao({
      enableHighAccuracy: false,
      timeout: TEMPO_MAXIMO_REDE_MS,
      maximumAge: IDADE_MAXIMA_CACHE_MS,
    });
  } catch (erroRede) {
    throw new Error(mensagemDeFalha(erroRede));
  }
}
