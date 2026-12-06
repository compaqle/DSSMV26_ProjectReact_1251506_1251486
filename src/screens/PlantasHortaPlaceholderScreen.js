import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { selecionarHorta } from '../actions';

export function PlantasHortaPlaceholderScreen({ horta }) {
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={() => dispatch(selecionarHorta(null))}
          style={({ pressed }) => [
            styles.botaoVoltar,
            pressed && styles.pressed,
          ]}>
          <Text style={styles.botaoVoltarTexto}>‹ Voltar</Text>
        </Pressable>

        <Text style={styles.titulo}>Plantas da Horta</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.hortaNome}>{horta.nome}</Text>

        {horta.localizacao ? (
          <Text style={styles.detalhe}>Localização: {horta.localizacao}</Text>
        ) : null}

        {typeof horta.latitude === 'number' &&
        typeof horta.longitude === 'number' ? (
          <Text style={styles.detalhe}>
            Coordenadas: {horta.latitude.toFixed(4)},{' '}
            {horta.longitude.toFixed(4)}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F4F8F4',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  botaoVoltar: {
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
    borderColor: '#D7E3D8',
  },
  botaoVoltarTexto: {
    fontSize: 14,
    fontWeight: '600',
    color: '#17231A',
  },
  pressed: {
    opacity: 0.78,
  },
  titulo: {
    fontSize: 22,
    fontWeight: '700',
    flex: 1,
    color: '#17231A',
  },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderColor: '#D7E3D8',
  },
  hortaNome: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
    color: '#17231A',
  },
  detalhe: {
    fontSize: 14,
    marginTop: 4,
    color: '#415546',
  },
});
