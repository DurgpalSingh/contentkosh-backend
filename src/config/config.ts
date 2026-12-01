const DEVELOPMENT_URL = 'http://localhost:3000';
export const ONE_HOUR_MS = 60 * 60 * 1000;

export const config = {
  jwt: {
    secret: process.env.JWT_SECRET || 'your-secret-key',
    accessTokenExpiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || '15m',
    refreshTokenExpiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN ? parseInt(process.env.REFRESH_TOKEN_EXPIRES_IN) : ONE_HOUR_MS,
    refreshTokenSecret: process.env.REFRESH_TOKEN_SECRET || 'refresh-secret-key',
    // Legacy - kept for backward compatibility during migration
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
  },
  server: {
    port: process.env.PORT || 8080,
    nodeEnv: process.env.NODE_ENV || 'development',
    appEnv: process.env.APP_ENV || 'unknown',
    frontendUrl: process.env.FRONTEND_URL || DEVELOPMENT_URL,
    backendUrl: (process.env.BACKEND_URL || `http://localhost:${process.env.PORT || 8080}`).replace(/\/+$/, ''),
  },
  aiAgent: {
    baseUrl: process.env.AI_AGENT_BASE_URL || 'http://localhost:8000',
    apiKey: process.env.AI_AGENT_API_KEY || undefined,
    timeoutMs: process.env.AI_AGENT_TIMEOUT_MS ? parseInt(process.env.AI_AGENT_TIMEOUT_MS) : 30000,
   queryTimeoutMs: process.env.AI_AGENT_QUERY_TIMEOUT_MS ? parseInt(process.env.AI_AGENT_QUERY_TIMEOUT_MS) : 120000,
  },
  cookies: {
    accessCookieName: process.env.ACCESS_COOKIE_NAME || 'ck_access_token',
    refreshCookieName: process.env.REFRESH_COOKIE_NAME || 'ck_refresh_token',
    domain: process.env.COOKIE_DOMAIN || undefined,
    accessCookieMaxAgeMs: process.env.ACCESS_COOKIE_MAX_AGE_MS ? parseInt(process.env.ACCESS_COOKIE_MAX_AGE_MS) : 16 * 60 * 1000,
    refreshCookieMaxAgeMs: process.env.REFRESH_COOKIE_MAX_AGE_MS ? parseInt(process.env.REFRESH_COOKIE_MAX_AGE_MS) : ONE_HOUR_MS,
    secure: process.env.COOKIE_SECURE ? process.env.COOKIE_SECURE === 'true' : process.env.NODE_ENV === 'production',
    sameSite: (process.env.COOKIE_SAME_SITE || 'lax').toLowerCase(),
    workspaceExpiryTime: process.env.WORKSPACE_EXPIRY_TIME || "60m"
  },
};
