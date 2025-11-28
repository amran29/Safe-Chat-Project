import knex from 'knex';
import config from '../config/knexfile'; // المسار الجديد الصحيح

const db = knex(config.development);

export default db;