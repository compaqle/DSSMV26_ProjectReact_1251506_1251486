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
  useColorScheme,
  View,
} from 'react-native';
import { adicionarHorta } from '../actions';
import { useStore } from '../flux';
import { HortaStore } from '../stores';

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

export function CriarHortaScreen({ onCancelar, onConcluir }) {
  const isDarkMode = useColorScheme() === 'dark';
  const { aCriar, erroCriar } = useStore(HortaStore);

  const [nome, setNome] = useState('');
  const [localizacao, setLocalizacao] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [erroValidacao, setErroValidacao] = useState(null);

  const handleGuardar = async () => {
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
    const sucesso = await adicionarHorta({
      nome: nomeLimpo,
      localizacao: localizacao.trim(),
      latitude: latParsed.numero,
      longitude: lonParsed.numero,
    });

    if (sucesso) {
      onConcluir();
    }
  };

  const erroVisivel = erroValidacao || erroCriar;

  return (
    <KeyboardAvoidingView
      style={[
        styles.container,
        isDarkMode ? styles.containerDark : styles.containerLight,
      ]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Pressable
            onPress={onCancelar}
            disabled={aCriar}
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
            Nova Horta
          </Text>
        </View>

        {erroVisivel ? (
          <View
            style={[
              styles.erroBox,
              isDarkMode ? styles.erroBoxDark : styles.erroBoxLight,
            ]}>
            <Text
              style={[
                styles.erroTexto,
                isDarkMode ? styles.erroTextoDark : styles.erroTextoLight,
              ]}>
              {erroVisivel}
            </Text>
          </View>
        ) : null}

        <View style={styles.campoGrupo}>
          <Text
            style={[
              styles.label,
              isDarkMode ? styles.textPrimaryDark : styles.textPrimaryLight,
            ]}>
            Nome da horta *
          </Text>
          <TextInput
            value={nome}
            onChangeText={setNome}
            placeholder="Ex.: Horta da Varanda"
            placeholderTextColor={isDarkMode ? '#6F8273' : '#7E9082'}
            editable={!aCriar}
            style={[
              styles.input,
              isDarkMode ? styles.inputDark : styles.inputLight,
            ]}
          />
        </View>

        <View style={styles.campoGrupo}>
          <Text
            style={[
              styles.label,
              isDarkMode ? styles.textPrimaryDark : styles.textPrimaryLight,
            ]}>
            Localização (opcional)
          </Text>
          <TextInput
            value={localizacao}
            onChangeText={setLocalizacao}
            placeholder="Ex.: Porto"
            placeholderTextColor={isDarkMode ? '#6F8273' : '#7E9082'}
            editable={!aCriar}
            style={[
              styles.input,
              isDarkMode ? styles.inputDark : styles.inputLight,
            ]}
          />
        </View>

        <View style={styles.coordenadasRow}>
          <View style={styles.coordenadaCol}>
            <Text
              style={[
                styles.label,
                isDarkMode ? styles.textPrimaryDark : styles.textPrimaryLight,
              ]}>
              Latitude *
            </Text>
            <TextInput
              value={latitude}
              onChangeText={setLatitude}
              placeholder="Ex.: 41.1579"
              placeholderTextColor={isDarkMode ? '#6F8273' : '#7E9082'}
              keyboardType="numeric"
              editable={!aCriar}
              style={[
                styles.input,
                isDarkMode ? styles.inputDark : styles.inputLight,
              ]}
            />
          </View>

          <View style={styles.coordenadaCol}>
            <Text
              style={[
                styles.label,
                isDarkMode ? styles.textPrimaryDark : styles.textPrimaryLight,
              ]}>
              Longitude *
            </Text>
            <TextInput
              value={longitude}
              onChangeText={setLongitude}
              placeholder="Ex.: -8.6291"
              placeholderTextColor={isDarkMode ? '#6F8273' : '#7E9082'}
              keyboardType="numeric"
              editable={!aCriar}
              style={[
                styles.input,
                isDarkMode ? styles.inputDark : styles.inputLight,
              ]}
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
  },
  containerLight: {
    backgroundColor: '#F4F8F4',
  },
  containerDark: {
    backgroundColor: '#101612',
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
  titulo: {
    fontSize: 22,
    fontWeight: '700',
    flex: 1,
  },
  erroBox: {
    marginBottom: 16,
    borderRadius: 10,
    borderWidth: 1,
    padding: 12,
  },
  erroBoxLight: {
    backgroundColor: '#FDECEC',
    borderColor: '#F5C2C2',
  },
  erroBoxDark: {
    backgroundColor: '#311B1B',
    borderColor: '#663434',
  },
  erroTexto: {
    fontSize: 14,
  },
  erroTextoLight: {
    color: '#8E1F1F',
  },
  erroTextoDark: {
    color: '#F4B8B8',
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
  },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
  },
  inputLight: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D7E3D8',
    color: '#17231A',
  },
  inputDark: {
    backgroundColor: '#1B241E',
    borderColor: '#2E3D32',
    color: '#EDF5EE',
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
  textPrimaryLight: {
    color: '#17231A',
  },
  textPrimaryDark: {
    color: '#EDF5EE',
  },
});
