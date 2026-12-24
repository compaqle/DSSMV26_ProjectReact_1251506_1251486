import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const COR_VERDE = '#2E7D32';
const COR_TEXTO = '#FFFFFF';

export function PlantaCard(props) {
  return (
    <View style={styles.cartao}>
      <View style={styles.linhaTitulo}>
        <Text style={styles.nome}>{props.planta.nome}</Text>
      </View>
      <Text style={styles.detalhe}>Espécie: {props.planta.especie}</Text>
    </View>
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
    marginBottom: 4,
  },
  nome: {
    color: COR_TEXTO,
    fontSize: 17,
    fontWeight: '700',
  },
  detalhe: {
    color: COR_TEXTO,
    fontSize: 14,
    marginTop: 2,
  },
});
