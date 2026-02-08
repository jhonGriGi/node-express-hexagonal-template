export const config = {
    env: globalThis.process.env.NODE_ENV || 'development',

    logger: {
        level: globalThis.process.env.LOG_LEVEL || 'info',
    },

    entryPoints: {
        api: {
            enabled: true,
            port: Number(globalThis.process.env.PORT) || 3000,
        },
    },
} as const;
