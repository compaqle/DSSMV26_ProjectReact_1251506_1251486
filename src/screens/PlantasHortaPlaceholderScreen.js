import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import { selecionarHorta } from '../actions';

export function PlantasHortaPlaceholderScreen({ horta }) {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <View
      style={[
        styles.container,
        isDarkMode ? styles.containerDark : styles.containerLight,
      ]}>
      <View style={styles.header}>
        <Pressable
          onPress={() => selecionarHorta(null)}
          style={({ pressed }) => [
            styles.botaoVoltar,
            isDarkMode ? styles.botaoVoltarDark : styles.botaoVoltarLight,
            pressed && styles.pressed,
          ]}>
          <Text
            style={[
              styles.botaoVoltarTexto,
              isDarkMode ? styles.textPrimaryDark : styles.textPrimaryLight,
            ]}>
            ‹ Voltar
          </Text>
        </Pressable>

        <Text
          style={[
            styles.titulo,
            isDarkMode ? styles.textPrimaryDark : styles.textPrimaryLight,
          ]}>
          Plantas da Horta
        </Text>
      </View>

      <View
        style={[
          styles.card,
          isDarkMode ? styles.cardDark : styles.cardLight,
        ]}>
        <Text
          style={[
            styles.hortaNome,
            isDarkMode ? styles.textPrimaryDark : styles.textPrimaryLight,
          ]}>
          {horta.nome}
        </Text>

        {horta.localizacao ? (
          <Text
            style={[
              styles.detalhe,
              isDarkMode ? styles.textSecondaryDark : styles.textSecondaryLight,
            ]}>
            Localização: {horta.localizacao}
          </Text>
        ) : null}

        {typeof horta.latitude === 'number' &&
        typeof horta.longitude === 'number' ? (
          <Text
            style={[
              styles.detalhe,
              isDarkMode ? styles.textSecondaryDark : styles.textSecondaryLight,
            ]}>
            Coordenadas: {horta.latitude.toFixed(4)},{' '}
            {horta.longitude.toFixed(4)}
          </Text>
        ) : null}
      </View>

      <View
        style={[
          styles.placeholderBox,
          isDarkMode ? styles.cardDark : styles.cardLight,
        ]}>
        <Text
          style={[
            styles.placeholderTitulo,
            isDarkMode ? styles.textPrimaryDark : styles.textPrimaryLight,
          ]}>
          Ecrã de plantas por implementar
        </Text>
        <Text
          style={[
            styles.placeholderTexto,
            isDarkMode ? styles.textSecondaryDark : styles.textSecondaryLight,
          ]}>
          A horta está selecionada na HortaStore. No próximo passo serão
          ligadas aqui as plantas associadas a esta horta.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  containerLight: {
    backgroundColor: '#F4F8F4',
  },
  containerDark: {
    backgroundColor: '#101612',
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
  },
  botaoVoltarLight: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D7E3D8',
  },
  botaoVoltarDark: {
    backgroundColor: '#1B241E',
    borderColor: '#2E3D32',
  },
  botaoVoltarTexto: {
    fontSize: 14,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.78,
  },
  titulo: {
    fontSize: 22,
    fontWeight: '700',
    flex: 1,
  },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  cardLight: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D7E3D8',
  },
  cardDark: {
    backgroundColor: '#1B241E',
    borderColor: '#2E3D32',
  },
  hortaNome: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
  },
  detalhe: {
    fontSize: 14,
    marginTop: 4,
  },
  placeholderBox: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
  },
  placeholderTitulo: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  placeholderTexto: {
    fontSize: 14,
    lineHeight: 20,
  },
  textPrimaryLight: {
    color: '#17231A',
  },
  textPrimaryDark: {
    color: '#EDF5EE',
  },
  textSecondaryLight: {
    color: '#415546',
  },
  textSecondaryDark: {
    color: '#B6C7B9',
  },
});
