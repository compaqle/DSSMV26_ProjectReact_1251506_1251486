import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { adicionarHorta, fecharCriarHorta } from '../actions';

function parseCoordenada(valor) {
  const limpo = valor.trim().replace(',', '.');
  if (!limpo) {
    return { vazio: true, valido: true, numero: null };
  }
  const numero = Number(limpo);
  if (!Number.isFinite(numero)) {
    return { vazio: false, valido: false, numero: null };
  }
  return { vazio: false, valido: true, numero };
}

export function CriarHortaScreen() {
  const dispatch = useDispatch();
  const { aCriar, erroCriar } = useSelector(state => state.horta);

  const [nome, setNome] = useState('');
  const [localizacao, setLocalizacao] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [erroValidacao, setErroValidacao] = useState(null);

  const handleGuardar = () => {
    const nomeLimpo = nome.trim();
    if (!nomeLimpo) {
      setErroValidacao('Indica o nome da horta.');
      return;
    }

    const latParsed = parseCoordenada(latitude);
    const lonParsed = parseCoordenada(longitude);

    if (
      latParsed.vazio ||
      !latParsed.valido ||
      latParsed.numero < -90 ||
      latParsed.numero > 90
    ) {
      setErroValidacao('Indica uma latitude válida (entre -90 e 90).');
      return;
    }

    if (
      lonParsed.vazio ||
      !lonParsed.valido ||
      lonParsed.numero < -180 ||
      lonParsed.numero > 180
    ) {
      setErroValidacao('Indica uma longitude válida (entre -180 e 180).');
      return;
    }

    setErroValidacao(null);
    dispatch(
      adicionarHorta({
        nome: nomeLimpo,
        localizacao: localizacao.trim(),
        latitude: latParsed.numero,
        longitude: lonParsed.numero,
      }),
    );
  };

  const erroVisivel = erroValidacao || erroCriar;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Pressable
            onPress={() => dispatch(fecharCriarHorta())}
            disabled={aCriar}
            style={({ pressed }) => [
              styles.botaoVoltar,
              pressed && styles.pressed,
            ]}>
            <Text style={styles.botaoVoltarTexto}>‹ Voltar</Text>
          </Pressable>

          <Text style={styles.titulo}>Nova Horta</Text>
        </View>

        {erroVisivel ? (
          <View style={styles.erroBox}>
            <Text style={styles.erroTexto}>{erroVisivel}</Text>
          </View>
        ) : null}

        <View style={styles.campoGrupo}>
          <Text style={styles.label}>Nome da horta *</Text>
          <TextInput
            value={nome}
            onChangeText={setNome}
            placeholder="Ex.: Horta da Varanda"
            placeholderTextColor="#7E9082"
            editable={!aCriar}
            style={styles.input}
          />
        </View>

        <View style={styles.campoGrupo}>
          <Text style={styles.label}>Localização (opcional)</Text>
          <TextInput
            value={localizacao}
            onChangeText={setLocalizacao}
            placeholder="Ex.: Porto"
            placeholderTextColor="#7E9082"
            editable={!aCriar}
            style={styles.input}
          />
        </View>

        <View style={styles.coordenadasRow}>
          <View style={styles.coordenadaCol}>
            <Text style={styles.label}>Latitude *</Text>
            <TextInput
              value={latitude}
              onChangeText={setLatitude}
              placeholder="Ex.: 41.1579"
              placeholderTextColor="#7E9082"
              keyboardType="numeric"
              editable={!aCriar}
              style={styles.input}
            />
          </View>

          <View style={styles.coordenadaCol}>
            <Text style={styles.label}>Longitude *</Text>
            <TextInput
              value={longitude}
              onChangeText={setLongitude}
              placeholder="Ex.: -8.6291"
              placeholderTextColor="#7E9082"
              keyboardType="numeric"
              editable={!aCriar}
              style={styles.input}
            />
          </View>
        </View>

        <Pressable
          onPress={handleGuardar}
          disabled={aCriar}
          style={({ pressed }) => [
            styles.botaoGuardar,
            aCriar && styles.botaoDesativado,
            pressed && styles.pressed,
          ]}>
          {aCriar ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Text style={styles.botaoGuardarTexto}>Guardar horta</Text>
          )}
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8F4',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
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
  titulo: {
    fontSize: 22,
    fontWeight: '700',
    flex: 1,
    color: '#17231A',
  },
  erroBox: {
    marginBottom: 16,
    borderRadius: 10,
    borderWidth: 1,
    padding: 12,
    backgroundColor: '#FDECEC',
    borderColor: '#F5C2C2',
  },
  erroTexto: {
    fontSize: 14,
    color: '#8E1F1F',
  },
  campoGrupo: {
    marginBottom: 14,
  },
  coordenadasRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  coordenadaCol: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
    color: '#17231A',
  },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    backgroundColor: '#FFFFFF',
    borderColor: '#D7E3D8',
    color: '#17231A',
  },
  botaoGuardar: {
    backgroundColor: '#2E7D32',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoGuardarTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  botaoDesativado: {
    opacity: 0.65,
  },
  pressed: {
    opacity: 0.8,
  },
});
