import React from 'react';
import { Pressable, Text, View } from 'react-native';

function formatarCoordenadas(latitude, longitude) {
  if (typeof latitude !== 'number' || typeof longitude !== 'number') {
    return null;
  }

  return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
}

export function HortaCard({ horta, onPress }) {
  const coordenadas = formatarCoordenadas(horta.latitude, horta.longitude);

  let blocoLocalizacao = null;
  if (typeof horta.localizacao === 'string' && horta.localizacao !== '') {
    blocoLocalizacao = <Text>{horta.localizacao}</Text>;
  }

  let blocoCoordenadas = null;
  if (coordenadas !== null) {
    blocoCoordenadas = <Text>GPS: {coordenadas}</Text>;
  }

  function abrirHorta() {
    onPress(horta);
  }

  return (
    <Pressable onPress={abrirHorta} accessibilityRole="button">
      <View>
        <Text>{horta.nome}</Text>
        <Text>Abrir ›</Text>
      </View>
      {blocoLocalizacao}
      {blocoCoordenadas}
    </Pressable>
  );
}
