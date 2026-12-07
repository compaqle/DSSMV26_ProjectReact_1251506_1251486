import { SECRETS } from './secrets.local';

function lerTexto(valor) {
  if (typeof valor !== 'string') {
    return '';
  }
  return valor.trim();
}

export function getRestDbConfig() {
  const dbname = lerTexto(SECRETS.RESTDB_DBNAME);
  const apikey = lerTexto(SECRETS.RESTDB_APIKEY);

  if (dbname === '' || apikey === '') {
    throw new Error(
      'Credenciais RestDB em falta. Cria src/config/secrets.local.js com RESTDB_DBNAME e RESTDB_APIKEY (ver secrets.local.example.js).',
    );
  }

  return {
    baseUrl: `https://${dbname}.restdb.io/rest`,
    apikey,
  };
}
