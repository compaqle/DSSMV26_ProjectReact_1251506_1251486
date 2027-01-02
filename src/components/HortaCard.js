import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CORES } from '../theme';

function formatarCoordenadas(latitude, longitude) {
  if (typeof latitude !== 'number' || typeof longitude !== 'number') {
    return null;
  }

  return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
}

export function HortaCard(props) {
  const coordenadas = formatarCoordenadas(props.horta.latitude, props.horta.longitude);

  let blocoLocalizacao = null;
  if (typeof props.horta.localizacao === 'string' && props.horta.localizacao !== '') {
    blocoLocalizacao = (
      <Text style={styles.detalhe}>{props.horta.localizacao}</Text>
    );
  }

  let blocoCoordenadas = null;
  if (coordenadas !== null) {
    blocoCoordenadas = <Text style={styles.detalhe}>GPS: {coordenadas}</Text>;
  }

  function abrirHorta() {
    props.onPress(props.horta);
  }

  return (
    <Pressable
      onPress={abrirHorta}
      accessibilityRole="button"
      style={styles.cartao}>
      <View style={styles.linhaTitulo}>
        <Text style={styles.nome}>{props.horta.nome}</Text>
        <Text style={styles.abrir}>Abrir ›</Text>
      </View>
      {blocoLocalizacao}
      {blocoCoordenadas}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cartao: {
    backgroundColor: CORES.CARTAO,
    borderWidth: 1,
    borderColor: CORES.BORDA,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  linhaTitulo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  nome: {
    color: CORES.TEXTO,
    fontSize: 17,
    fontWeight: '700',
    flexShrink: 1,
  },
  abrir: {
    color: CORES.VERDE_TEXTO,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 12,
  },
  detalhe: {
    color: CORES.TEXTO_SECUNDARIO,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
  },
});
