import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

const COR_CARTAO = '#1B1B1B';
const COR_BORDA = '#2E7D32';
const COR_TEXTO = '#FFFFFF';
const COR_ROTULO = '#A5D6A7';

function formatarIntervalo(min, max, unidade) {
  if (min === null && max === null) {
    return '';
  }

  if (min === null) {
    return `${max}${unidade}`;
  }

  if (max === null) {
    return `${min}${unidade}`;
  }

  return `${min} - ${max}${unidade}`;
}

function adicionarLinhaSeExistir(linhas, id, rotulo, valor) {
  if (typeof valor !== 'string') {
    return;
  }

  const limpo = valor.trim();
  if (limpo === '') {
    return;
  }

  linhas.push({ id, rotulo, valor: limpo });
}

function construirLinhas(cuidados) {
  const linhas = [];

  adicionarLinhaSeExistir(
    linhas,
    'temperatura',
    'Temperatura',
    formatarIntervalo(cuidados.minTemp, cuidados.maxTemp, ' °C'),
  );
  adicionarLinhaSeExistir(
    linhas,
    'humidadeAr',
    'Humidade do ar',
    formatarIntervalo(cuidados.minEnvHumid, cuidados.maxEnvHumid, ' %'),
  );
  adicionarLinhaSeExistir(
    linhas,
    'humidadeSolo',
    'Humidade do solo',
    formatarIntervalo(cuidados.minSoilMoist, cuidados.maxSoilMoist, ' %'),
  );
  adicionarLinhaSeExistir(
    linhas,
    'luz',
    'Luz',
    formatarIntervalo(cuidados.minLightLux, cuidados.maxLightLux, ' lux'),
  );
  adicionarLinhaSeExistir(
    linhas,
    'condutividade',
    'Condutividade do solo',
    formatarIntervalo(cuidados.minSoilEc, cuidados.maxSoilEc, ' µS/cm'),
  );
  adicionarLinhaSeExistir(linhas, 'categoria', 'Categoria', cuidados.categoria);
  adicionarLinhaSeExistir(linhas, 'origem', 'Origem', cuidados.origem);

  return linhas;
}

export function CuidadosEspecieCard(props) {
  const cuidados = props.cuidados;
  const linhas = construirLinhas(cuidados);

  let blocoImagem = null;
  if (typeof cuidados.imagemUrl === 'string' && cuidados.imagemUrl !== '') {
    blocoImagem = (
      <Image
        source={{ uri: cuidados.imagemUrl }}
        style={styles.imagem}
        resizeMode="cover"
      />
    );
  }

  let blocoLinhas = null;
  if (linhas.length === 0) {
    blocoLinhas = (
      <Text style={styles.vazio}>
        Sem dados de cuidados disponíveis para esta espécie.
      </Text>
    );
  } else {
    blocoLinhas = linhas.map(function renderLinha(linha) {
      return (
        <View key={linha.id} style={styles.linha}>
          <Text style={styles.rotulo}>{linha.rotulo}</Text>
          <Text style={styles.valor}>{linha.valor}</Text>
        </View>
      );
    });
  }

  return (
    <View style={styles.cartao}>
      {blocoImagem}
      {blocoLinhas}
    </View>
  );
}

const styles = StyleSheet.create({
  cartao: {
    backgroundColor: COR_CARTAO,
    borderWidth: 1,
    borderColor: COR_BORDA,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  imagem: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginBottom: 12,
  },
  linha: {
    marginBottom: 10,
  },
  rotulo: {
    color: COR_ROTULO,
    fontSize: 13,
    fontWeight: '600',
  },
  valor: {
    color: COR_TEXTO,
    fontSize: 15,
    marginTop: 2,
  },
  vazio: {
    color: COR_TEXTO,
    fontSize: 14,
  },
});
