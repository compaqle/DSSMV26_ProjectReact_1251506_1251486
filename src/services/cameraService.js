import { PermissionsAndroid } from 'react-native';
import { launchCamera } from 'react-native-image-picker';

const ERRO_PERMISSAO = 'Permissão da câmara recusada.';
const ERRO_INDISPONIVEL = 'A câmara não está disponível neste dispositivo.';
const ERRO_GENERICO = 'Não foi possível tirar a fotografia.';

export async function pedirPermissaoCamera() {
  const resultado = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.CAMERA,
    {
      title: 'Permissão da câmara',
      message:
        'Precisamos de acesso à câmara para associar fotografias ao diário da planta.',
      buttonPositive: 'Permitir',
      buttonNegative: 'Cancelar',
    },
  );

  return resultado === PermissionsAndroid.RESULTS.GRANTED;
}

export async function tirarFoto() {
  const temPermissao = await pedirPermissaoCamera();
  if (!temPermissao) {
    throw new Error(ERRO_PERMISSAO);
  }

  const resposta = await launchCamera({
    mediaType: 'photo',
    includeBase64: true,
    maxWidth: 800,
    maxHeight: 800,
    quality: 0.7,
    saveToPhotos: false,
  });

  if (!resposta) {
    throw new Error(ERRO_GENERICO);
  }

  if (resposta.didCancel) {
    return null;
  }

  if (resposta.errorCode) {
    if (resposta.errorCode === 'permission') {
      throw new Error(ERRO_PERMISSAO);
    }
    if (resposta.errorCode === 'camera_unavailable') {
      throw new Error(ERRO_INDISPONIVEL);
    }
    let mensagem = ERRO_GENERICO;
    if (
      typeof resposta.errorMessage === 'string' &&
      resposta.errorMessage.trim() !== ''
    ) {
      mensagem = resposta.errorMessage;
    }
    throw new Error(mensagem);
  }

  if (!Array.isArray(resposta.assets) || resposta.assets.length === 0) {
    throw new Error(ERRO_GENERICO);
  }

  const primeiraFoto = resposta.assets[0];
  if (!primeiraFoto || !primeiraFoto.base64) {
    throw new Error(ERRO_GENERICO);
  }

  return primeiraFoto.base64;
}
