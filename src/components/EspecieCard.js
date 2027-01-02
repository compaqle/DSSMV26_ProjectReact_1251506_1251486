import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CORES } from '../theme';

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
        <Text style={styles.nome}>{props.nome}</Text>
        <Text style={styles.escolher}>Escolher ›</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cartao: {
    backgroundColor: CORES.CARTAO,
    borderWidth: 1,
    borderColor: CORES.BORDA,
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
  },
  linhaTitulo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nome: {
    color: CORES.TEXTO,
    fontSize: 15,
    fontWeight: '600',
    flexShrink: 1,
  },
  escolher: {
    color: CORES.VERDE_TEXTO,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 12,
  },
});
