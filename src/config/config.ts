export const config = {
  env: process.env.NODE_ENV || 'development',
  
  logger: {
    level: process.env.LOG_LEVEL || 'info',
  },

  entryPoints: {
    api: {
      enabled: true,
      port: Number(process.env.PORT) || 3000,
    },
  },
} as const
