const AGENT_CODE_COOKIE_KEY = 'agentCode';

const normalizeAgentCode = (value: unknown) => {
  if (Array.isArray(value)) {
    return String(value[0] ?? '').trim();
  }
  return String(value ?? '').trim();
};

export const useAgentCode = () => {
  const agentCodeCookie = useCookie<string>(AGENT_CODE_COOKIE_KEY, {
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30,
  });

  const saveAgentCode = (value: unknown) => {
    const normalized = normalizeAgentCode(value);
    if (!normalized) return '';
    agentCodeCookie.value = normalized;
    return normalized;
  };

  const getAgentCode = (value?: unknown) => {
    const fromValue = normalizeAgentCode(value);
    if (fromValue) return fromValue;
    return normalizeAgentCode(agentCodeCookie.value);
  };

  const clearAgentCode = () => {
    agentCodeCookie.value = '';
  };

  return {
    saveAgentCode,
    getAgentCode,
    clearAgentCode,
  };
};
