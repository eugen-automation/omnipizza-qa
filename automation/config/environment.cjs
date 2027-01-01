// @ts-check
const { existsSync, readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const { parseEnv } = require('node:util');

const file = resolve(__dirname, '../../.env');
const local = existsSync(file) ? parseEnv(readFileSync(file, 'utf8')) : {};

/** @param {string} key */
function required(key) {
  const value = process.env[key] ?? local[key];
  if (!value?.trim()) throw Error('Missing ' + key);
  return value;
}

/** @param {string} key @param {string} approved */
function sandbox(key, approved) {
  if (required(key) !== approved) throw Error('Unapproved ' + key);
  return approved;
}

/** @param {string} role */
function account(role) {
  const username = required(role + '_USERNAME');
  if (!/^\w+$/.test(username)) throw Error('Unsupported username for ' + role);
  const roles = ['STANDARD','PROBLEM','PERFORMANCE','ERROR','A11Y','SECURITY','LOCKED'];
  for (const other of roles) {
    const key = other + '_USERNAME';
    if (other !== role && (process.env[key] ?? local[key]) === username) {
      throw Error('Duplicate username for ' + role);
    }
  }
  return { username, password: required(role + '_PASSWORD') };
}

/** @param {string} tag */
function android(tag) {
  /** @type {Record<string, string>} */
  const vars = { MAESTRO_APP_ID: sandbox('ANDROID_APP_ID', 'com.omnipizza.app') };
  const roles = ['STANDARD','PROBLEM','PERFORMANCE','ERROR'];
  for (const role of roles) {
    if (tag === 'smoke' && role !== 'STANDARD' || tag === 'persona' && role === 'STANDARD') continue;
    const user = account(role);
    vars['MAESTRO_USER_' + role] = user.username;
    vars['MAESTRO_PASSWORD_' + role] = user.password;
  }
  return vars;
}

module.exports = { account, sandbox, android };
