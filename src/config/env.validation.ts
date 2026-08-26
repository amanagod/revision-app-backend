import * as Joi from 'joi';

export const envValidationSchema = Joi.object({
  Node_ENV: Joi.string()
    .valid('local', 'development', 'production')
    .default('local')
    .required(),
  PORT: Joi.number().default(5000).port(),

  API_PREFIX: Joi.string().default('api'),

  DATABASE_URL: Joi.string()
    .required()
    .uri({ scheme: ['postgresql'] }),

  JWT_ACCESS_SECRET: Joi.string().min(32).required(),
  JWT_ACCESS_EXPIRES_IN: Joi.string().default('15m'),
  JWT_REFRESH_SECRET: Joi.string().min(32).required(),
  JWT_REFRESH_EXPIRES_IN: Joi.string().default('7d'),

  CORS_ORIGINS: Joi.string().required(),
  LOG_LEVEL: Joi.string()
    .valid('fatal', 'error', 'warn', 'info', 'debug', 'trace')
    .default('info'),

  SWAGGER_ENABLED: Joi.boolean().default(false),
  SWAGGER_PATH: Joi.string().default('docs'),

  THROTTLE_TTL: Joi.number().default(60),
  THROTTLE_LIMIT: Joi.number().default(100),
});
