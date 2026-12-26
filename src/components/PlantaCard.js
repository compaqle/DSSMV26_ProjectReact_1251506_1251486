import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const COR_VERDE = '#2E7D32';
const COR_TEXTO = '#FFFFFF';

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
    backgroundColor: COR_VERDE,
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
    marginTop: 2,
  },
});
