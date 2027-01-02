import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CORES } from '../theme';

const COR_FRIO = '#1565C0';
const COR_CALOR = '#D84315';
const COR_HUMIDADE_ALTA = '#00695C';
const COR_HUMIDADE_BAIXA = '#A65E00';
const COR_PADRAO = '#424242';

function doisDigitos(numero) {
  return String(numero).padStart(2, '0');
}

function formatarDataHora(dataHora) {
  if (typeof dataHora !== 'number' || !Number.isFinite(dataHora)) {
    return '';
  }

  const data = new Date(dataHora);
  const dia = doisDigitos(data.getDate());
  const mes = doisDigitos(data.getMonth() + 1);
  const hora = doisDigitos(data.getHours());
  const minuto = doisDigitos(data.getMinutes());
  return `${dia}/${mes} às ${hora}:${minuto}`;
}

function infoDoTipo(tipo) {
  if (tipo === 'TEMPERATURA_BAIXA') {
    return { etiqueta: 'Frio previsto', cor: COR_FRIO };
  }
  if (tipo === 'TEMPERATURA_ALTA') {
    return { etiqueta: 'Calor previsto', cor: COR_CALOR };
  }
  if (tipo === 'HUMIDADE_SOLO_ALTA') {
    return { etiqueta: 'Excesso de humidade', cor: COR_HUMIDADE_ALTA };
  }
  if (tipo === 'HUMIDADE_SOLO_BAIXA') {
    return { etiqueta: 'Baixa humidade', cor: COR_HUMIDADE_BAIXA };
  }
  return { etiqueta: 'Aviso meteorológico', cor: COR_PADRAO };
}

export function AvisoCard(props) {
  const aviso = props.aviso;
  const infoTipo = infoDoTipo(aviso.tipo);
  const textoData = formatarDataHora(aviso.dataHora);

  let blocoData = null;
  if (textoData !== '') {
    blocoData = <Text style={styles.data}>{textoData}</Text>;
  }

  let blocoHorta = null;
  if (typeof aviso.nomeHorta === 'string' && aviso.nomeHorta !== '') {
    blocoHorta = <Text style={styles.horta}>Horta: {aviso.nomeHorta}</Text>;
  }

  let blocoMensagem = null;
  if (typeof aviso.mensagem === 'string' && aviso.mensagem !== '') {
    blocoMensagem = <Text style={styles.mensagem}>{aviso.mensagem}</Text>;
  }

  return (
    <View style={[styles.cartao, { borderLeftColor: infoTipo.cor }]}>
      <View style={styles.cabecalho}>
        <View style={[styles.etiquetaBox, { backgroundColor: infoTipo.cor }]}>
          <Text style={styles.etiquetaTexto}>{infoTipo.etiqueta}</Text>
        </View>
        {blocoData}
      </View>

      <Text style={styles.planta}>{aviso.nomePlanta}</Text>
      {blocoHorta}
      {blocoMensagem}
    </View>
  );
}

const styles = StyleSheet.create({
  cartao: {
    backgroundColor: CORES.CARTAO,
    borderWidth: 1,
    borderColor: CORES.BORDA,
    borderRadius: 12,
    borderLeftWidth: 4,
    padding: 16,
    marginBottom: 12,
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    gap: 8,
  },
  etiquetaBox: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  etiquetaTexto: {
    color: CORES.TEXTO,
    fontSize: 12,
    fontWeight: '700',
  },
  data: {
    color: CORES.TEXTO_SECUNDARIO,
    fontSize: 13,
    fontWeight: '600',
  },
  planta: {
    color: CORES.TEXTO,
    fontSize: 17,
    fontWeight: '700',
  },
  horta: {
    color: CORES.TEXTO_SECUNDARIO,
    fontSize: 13,
    marginTop: 2,
  },
  mensagem: {
    color: CORES.TEXTO,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },
});
