import type { ILogger } from '@shared/domain/logger.interface';
import type { Server } from 'node:http';
import { config } from '@config/config';
import { container } from '@config/di-container';
import { createApp } from './entry-points/api/app';

let server: Server;

async function startServer() {
    try {
        const logger = container.get<ILogger>('ILogger');
        const app = createApp();
        const port = config.entryPoints.api.port;

        server = app.listen(port, () => {
            logger.info(`Server ready at: http://localhost:${port}`);
        });
    }
    catch (error) {
        console.error('Failed to start server:', error);
        globalThis.process.exit(1);
    }
}

async function stopServer() {
    const logger = container.get<ILogger>('ILogger');
    logger.info('Shutting down gracefully...');

    if (server) {
        server.close(() => {
            logger.info('Server stopped');
            globalThis.process.exit(0);
        });
    }
    else {
        globalThis.process.exit(0);
    }
}

globalThis.process.on('SIGTERM', stopServer);
globalThis.process.on('SIGINT', stopServer);

startServer();
