import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CORES } from '../theme';

export function PlantaCard(props) {
  function abrirPlanta() {
    if (typeof props.onPress === 'function') {
      props.onPress(props.planta);
    }
  }

  return (
    <Pressable
      onPress={abrirPlanta}
      accessibilityRole="button"
      style={styles.cartao}>
      <View style={styles.linhaTitulo}>
        <Text style={styles.nome}>{props.planta.nome}</Text>
        <Text style={styles.abrir}>Abrir ›</Text>
      </View>
      <Text style={styles.detalhe}>Espécie: {props.planta.especie}</Text>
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
    marginBottom: 4,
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
    marginTop: 2,
  },
});
