import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export const standard = 'standard_user';
export const baseline = [standard, 'problem_user', 'performance_glitch_user', 'error_user'];
export const exploratory = ['a11y_glitch_user', 'security_glitch_user'];

export function fixturePassword(): string {
  const file = resolve(__dirname, '../../requirements/source/Product_Requirement_Doc.md');
  const value = readFileSync(file, 'utf8').match(/\| `standard_user` \| `([^`]+)`/i)?.[1];
  if (!value) throw Error('Missing approved PRD fixture');
  return value;
}