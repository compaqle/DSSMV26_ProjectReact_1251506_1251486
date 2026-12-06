import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

function formatarCoordenadas(latitude, longitude) {
  if (typeof latitude !== 'number' || typeof longitude !== 'number') {
    return null;
  }
  return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
}

export function HortaCard({ horta, onPress, isDarkMode }) {
  const coordenadas = formatarCoordenadas(horta.latitude, horta.longitude);

  return (
    <Pressable
      onPress={() => onPress(horta)}
      style={({ pressed }) => [
        styles.card,
        isDarkMode ? styles.cardDark : styles.cardLight,
        pressed && styles.cardPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Abrir horta ${horta.nome}`}>
      <View style={styles.headerRow}>
        <Text
          style={[
            styles.nome,
            isDarkMode ? styles.textPrimaryDark : styles.textPrimaryLight,
          ]}>
          {horta.nome}
        </Text>
        <Text style={styles.acaoHint}>Abrir ›</Text>
      </View>

      {horta.localizacao ? (
        <Text
          style={[
            styles.detalhe,
            isDarkMode ? styles.textSecondaryDark : styles.textSecondaryLight,
          ]}>
          {horta.localizacao}
        </Text>
      ) : null}

      {coordenadas ? (
        <Text
          style={[
            styles.coordenadas,
            isDarkMode ? styles.textMutedDark : styles.textMutedLight,
          ]}>
          GPS: {coordenadas}
        </Text>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
  },
  cardLight: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D7E3D8',
  },
  cardDark: {
    backgroundColor: '#1B241E',
    borderColor: '#2E3D32',
  },
  cardPressed: {
    opacity: 0.78,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  nome: {
    fontSize: 18,
    fontWeight: '700',
    flex: 1,
  },
  acaoHint: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2E7D32',
  },
  detalhe: {
    fontSize: 14,
    marginTop: 6,
  },
  coordenadas: {
    fontSize: 12,
    marginTop: 4,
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
  textMutedLight: {
    color: '#6A7B6E',
  },
  textMutedDark: {
    color: '#889B8C',
  },
});
