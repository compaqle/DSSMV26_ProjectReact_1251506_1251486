import { SECRETS } from './secrets.local';

export function getRestDbConfig() {
  const dbname = (SECRETS?.RESTDB_DBNAME ?? '').trim();
  const apikey = (SECRETS?.RESTDB_APIKEY ?? '').trim();

  if (!dbname || !apikey) {
    throw new Error(
      'Credenciais RestDB em falta. Preenche RESTDB_DBNAME e RESTDB_APIKEY em src/config/secrets.local.js.',
    );
  }

  return {
    baseUrl: `https://${dbname}.restdb.io/rest`,
    apikey,
  };
}
