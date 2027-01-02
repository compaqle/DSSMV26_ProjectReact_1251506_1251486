import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { CORES } from '../theme';

function formatarDataHora(dataHora) {
  if (!dataHora) {
    return 'Data desconhecida';
  }

  const data = new Date(dataHora);
  const dia = data.toLocaleDateString('pt-PT');
  const hora = data.toLocaleTimeString('pt-PT', {
    hour: '2-digit',
    minute: '2-digit',
  });
  return `${dia} às ${hora}`;
}

export function RegistoDiarioCard(props) {
  const registo = props.registo;

  let blocoFoto = null;
  if (registo.fotoBase64) {
    blocoFoto = (
      <Image
        source={{ uri: `data:image/jpeg;base64,${registo.fotoBase64}` }}
        style={styles.imagem}
        resizeMode="cover"
      />
    );
  }

  return (
    <View style={styles.cartao}>
      <View style={styles.cabecalho}>
        <Text style={styles.data}>{formatarDataHora(registo.dataHora)}</Text>
        <Pressable
          onPress={props.onApagar}
          disabled={props.desativado === true}
          accessibilityRole="button"
          style={styles.botaoApagar}>
          <Text style={styles.textoApagar}>Apagar</Text>
        </Pressable>
      </View>

      <Text style={styles.texto}>{registo.texto}</Text>
      {blocoFoto}
    </View>
  );
}

const styles = StyleSheet.create({
  cartao: {
    backgroundColor: CORES.CARTAO,
    borderColor: CORES.BORDA,
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  data: {
    color: CORES.VERDE_TEXTO,
    fontSize: 13,
    fontWeight: '600',
  },
  botaoApagar: {
    backgroundColor: CORES.PERIGO_FUNDO,
    borderWidth: 1,
    borderColor: CORES.PERIGO_BORDA,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  textoApagar: {
    color: CORES.PERIGO_TEXTO,
    fontSize: 12,
    fontWeight: '600',
  },
  texto: {
    color: CORES.TEXTO,
    fontSize: 15,
    lineHeight: 21,
  },
  imagem: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginTop: 10,
  },
});
