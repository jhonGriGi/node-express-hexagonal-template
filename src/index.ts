import type { Server } from 'node:http'
import { container } from '@config/di-container'
import { createApp } from './entry-points/api/app'
import { config } from '@config/config'
import type { ILogger } from '@shared/domain/logger.interface'

let server: Server

async function startServer() {
  try {
    const logger = container.get<ILogger>('ILogger')
    const app = createApp()
    const port = config.entryPoints.api.port

    server = app.listen(port, () => {
      logger.info(`Server ready at: http://localhost:${port}`)
    })
  }
  catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

async function stopServer() {
  const logger = container.get<ILogger>('ILogger')
  logger.info('Shutting down gracefully...')
  
  if (server) {
    server.close(() => {
      logger.info('Server stopped')
      process.exit(0)
    })
  }
  else {
    process.exit(0)
  }
}

process.on('SIGTERM', stopServer)
process.on('SIGINT', stopServer)

startServer()
