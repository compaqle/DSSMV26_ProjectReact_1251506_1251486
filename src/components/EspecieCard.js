import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { getNomeEspecie } from '../stores';

const COR_VERDE = '#2E7D32';
const COR_TEXTO = '#FFFFFF';

export function EspecieCard(props) {
  function escolher() {
    props.onPress(props.especie);
  }

  return (
    <Pressable
      onPress={escolher}
      accessibilityRole="button"
      style={styles.cartao}>
      <View style={styles.linhaTitulo}>
        <Text style={styles.nome}>{getNomeEspecie(props.especie)}</Text>
        <Text style={styles.escolher}>Escolher ›</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cartao: {
    backgroundColor: COR_VERDE,
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
  },
  linhaTitulo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nome: {
    color: COR_TEXTO,
    fontSize: 15,
    fontWeight: '600',
    flexShrink: 1,
  },
  escolher: {
    color: COR_TEXTO,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 12,
  },
});
