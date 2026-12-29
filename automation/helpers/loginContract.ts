// Never serialize a response in diagnostics.
export function violations(status: number, raw: unknown, persona: string): string[] {
  const issues = status === 200 ? [] : ['status'];
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return [...issues, 'body'];
  const body = raw as Record<string, unknown>;
  for (const field of ['access_token','token_type','username','behavior']) {
    if (!Object.hasOwn(body, field)) issues.push('missing:' + field);
    else if (field === 'username' && body.username !== persona) issues.push('identity');
    else if (field === 'access_token' && (typeof body.access_token !== 'string' || !body.access_token.trim())) issues.push('token');
  }
  return issues;
}

