export const config = {
  env: process.env.NODE_ENV || 'development',
  
  logger: {
    level: process.env.LOG_LEVEL || 'info',
  },

  entryPoints: {
    api: {
      enabled: process.env.ENABLE_API !== 'false',
      port: Number(process.env.PORT) || 3000,
    },
    graphql: {
      enabled: process.env.ENABLE_GRAPHQL === 'true',
      port: Number(process.env.GRAPHQL_PORT) || 4000,
    },
    kafka: {
      enabled: process.env.ENABLE_KAFKA === 'true',
      brokers: process.env.KAFKA_BROKERS?.split(',') || ['localhost:9092'],
    },
  },
} as const
