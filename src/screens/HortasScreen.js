import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import { carregarHortas, selecionarHorta } from '../actions';
import { HortaCard } from '../components';
import { useStore } from '../flux';
import { HortaStore } from '../stores';

export function HortasScreen({ onCriarHorta }) {
  const isDarkMode = useColorScheme() === 'dark';
  const { hortas, carregando, erro } = useStore(HortaStore);

  useEffect(() => {
    const estadoAtual = HortaStore.getState();
    if (
      estadoAtual.hortas.length === 0 &&
      !estadoAtual.carregando &&
      !estadoAtual.erro
    ) {
      carregarHortas();
    }
  }, []);

  const handleSelecionar = horta => {
    if (horta?.id) {
      selecionarHorta(horta.id);
    }
  };

  const renderEmptyComponent = () => {
    if (carregando) {
      return (
        <View style={styles.estadoCentro}>
          <ActivityIndicator size="large" color="#2E7D32" />
          <Text
            style={[
              styles.estadoTexto,
              isDarkMode ? styles.textSecondaryDark : styles.textSecondaryLight,
            ]}>
            A carregar hortas...
          </Text>
        </View>
      );
    }

    if (erro) {
      return null;
    }

    return (
      <View style={styles.estadoCentro}>
        <Text
          style={[
            styles.estadoTexto,
            isDarkMode ? styles.textSecondaryDark : styles.textSecondaryLight,
          ]}>
          Ainda não existem hortas registadas.
        </Text>
      </View>
    );
  };

  return (
    <View
      style={[
        styles.container,
        isDarkMode ? styles.containerDark : styles.containerLight,
      ]}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text
            style={[
              styles.titulo,
              isDarkMode ? styles.textPrimaryDark : styles.textPrimaryLight,
            ]}>
            PlantKeep
          </Text>
          <Text
            style={[
              styles.subtitulo,
              isDarkMode ? styles.textSecondaryDark : styles.textSecondaryLight,
            ]}>
            As minhas hortas
          </Text>
        </View>

        <View style={styles.headerActions}>
          <Pressable
            onPress={onCriarHorta}
            style={({ pressed }) => [
              styles.botaoNova,
              pressed && styles.botaoPressed,
            ]}>
            <Text style={styles.botaoAtualizarTexto}>+ Nova</Text>
          </Pressable>

          <Pressable
            onPress={carregarHortas}
            disabled={carregando}
            style={({ pressed }) => [
              styles.botaoAtualizar,
              carregando && styles.botaoDesativado,
              pressed && styles.botaoPressed,
            ]}>
            <Text style={styles.botaoAtualizarTexto}>
              {carregando ? '...' : 'Atualizar'}
            </Text>
          </Pressable>
        </View>
      </View>

      {erro ? (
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
            {erro}
          </Text>
          <Pressable
            onPress={carregarHortas}
            style={({ pressed }) => [
              styles.botaoTentar,
              pressed && styles.botaoPressed,
            ]}>
            <Text style={styles.botaoTentarTexto}>Tentar novamente</Text>
          </Pressable>
        </View>
      ) : null}

      <FlatList
        data={hortas}
        keyExtractor={(item, index) => item.id || `${item.nome}-${index}`}
        renderItem={({ item }) => (
          <HortaCard
            horta={item}
            onPress={handleSelecionar}
            isDarkMode={isDarkMode}
          />
        )}
        contentContainerStyle={
          hortas.length === 0 ? styles.listaVaziaContent : styles.listaContent
        }
        ListEmptyComponent={renderEmptyComponent}
        refreshControl={
          <RefreshControl
            refreshing={carregando && hortas.length > 0}
            onRefresh={carregarHortas}
            tintColor="#2E7D32"
          />
        }
      />
    </View>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerText: {
    flex: 1,
    paddingRight: 12,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  titulo: {
    fontSize: 26,
    fontWeight: '800',
  },
  subtitulo: {
    fontSize: 15,
    marginTop: 2,
  },
  botaoNova: {
    backgroundColor: '#1B5E20',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  botaoAtualizar: {
    backgroundColor: '#2E7D32',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  botaoAtualizarTexto: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  botaoDesativado: {
    opacity: 0.6,
  },
  botaoPressed: {
    opacity: 0.8,
  },
  erroBox: {
    marginHorizontal: 16,
    marginBottom: 12,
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
  botaoTentar: {
    marginTop: 10,
    alignSelf: 'flex-start',
    backgroundColor: '#B71C1C',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  botaoTentarTexto: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  listaContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  listaVaziaContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  estadoCentro: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
  },
  estadoTexto: {
    fontSize: 15,
    marginTop: 12,
    textAlign: 'center',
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
