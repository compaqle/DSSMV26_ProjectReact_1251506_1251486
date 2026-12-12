import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BotaoVoltar } from '../components';

const COR_FUNDO = '#000000';
const COR_TEXTO = '#FFFFFF';
const COR_VERDE = '#2E7D32';

export function PlantasHortaPlaceholderScreen(props) {
  let blocoLocalizacao = null;
  if (typeof props.horta.localizacao === 'string' && props.horta.localizacao !== '') {
    blocoLocalizacao = (
      <Text style={styles.detalhe}>Localização: {props.horta.localizacao}</Text>
    );
  }

  let blocoCoordenadas = null;
  if (typeof props.horta.latitude === 'number' && typeof props.horta.longitude === 'number') {
    blocoCoordenadas = (
      <Text style={styles.detalhe}>
        Coordenadas: {props.horta.latitude.toFixed(4)}, {props.horta.longitude.toFixed(4)}
      </Text>
    );
  }

  function fecharHorta() {
    if (props.onVoltar !== null && props.onVoltar !== undefined) {
      props.onVoltar();
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <BotaoVoltar onPress={fecharHorta} />
        <Text style={styles.titulo}>Plantas da Horta</Text>
      </View>

      <View style={styles.cartao}>
        <Text style={styles.nome}>{props.horta.nome}</Text>
        {blocoLocalizacao}
        {blocoCoordenadas}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: COR_FUNDO,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  titulo: {
    color: COR_TEXTO,
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 12,
  },
  cartao: {
    backgroundColor: COR_VERDE,
    padding: 16,
    borderRadius: 12,
  },
  nome: {
    color: COR_TEXTO,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  detalhe: {
    color: COR_TEXTO,
    fontSize: 14,
    marginTop: 4,
  },
});
