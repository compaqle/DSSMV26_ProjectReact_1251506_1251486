import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { selecionarHorta } from '../actions';
import { BotaoVoltar } from '../components';

export function PlantasHortaPlaceholderScreen({ horta }) {
  let blocoLocalizacao = null;
  if (typeof horta.localizacao === 'string' && horta.localizacao !== '') {
    blocoLocalizacao = <Text>Localização: {horta.localizacao}</Text>;
  }

  let blocoCoordenadas = null;
  if (typeof horta.latitude === 'number' && typeof horta.longitude === 'number') {
    blocoCoordenadas = (
      <Text>
        Coordenadas: {horta.latitude.toFixed(4)}, {horta.longitude.toFixed(4)}
      </Text>
    );
  }

  function fecharHorta() {
    selecionarHorta(null);
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <BotaoVoltar onPress={fecharHorta} />
        <Text>Plantas da Horta</Text>
      </View>

      <View>
        <Text>{horta.nome}</Text>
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
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
