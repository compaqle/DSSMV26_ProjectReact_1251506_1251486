import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const COR_VERDE = '#2E7D32';
const COR_TEXTO = '#FFFFFF';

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
    backgroundColor: COR_VERDE,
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
    color: COR_TEXTO,
    fontSize: 17,
    fontWeight: '700',
    flexShrink: 1,
  },
  abrir: {
    color: COR_TEXTO,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 12,
  },
  detalhe: {
    color: COR_TEXTO,
    fontSize: 14,
    marginTop: 4,
  },
});
