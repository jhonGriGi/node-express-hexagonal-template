import type { Server } from 'node:http'
import express from 'express'
import { inject, injectable } from 'tsyringe'
import type { EntryPoint } from '../entry-point.interface'
import { entryPointsConfig } from '../../config/entry-points.config'
import type { HealthCheckUseCase } from '@shared/application/health-check.use-case'
import type { ILogger } from '@shared/domain/logger.interface'
import { UserController } from '@api/user.controller'
import { container } from '../../config/di-container'

@injectable()
export class ApiEntryPoint implements EntryPoint {
  name = 'API'
  private server?: Server
  private app = express()

  constructor(
    @inject('HealthCheckUseCase') private healthCheckUseCase: HealthCheckUseCase,
    @inject('ILogger') private logger: ILogger,
  ) {
    this.app.use(express.json())
    this.setupRoutes()
  }

  private setupRoutes() {
    this.app.get('/health', (req, res) => {
      const result = this.healthCheckUseCase.execute()
      res.status(200).json(result)
    })

    const userController = container.resolve(UserController)
    this.app.use('/users', userController.router)
  }

  async start() {
    const { port } = entryPointsConfig.api
    return new Promise<void>((resolve) => {
      this.server = this.app.listen(port, () => {
        this.logger.info(`[${this.name}] Server ready at: http://localhost:${port}`)
        resolve()
      })
    })
  }

  async stop() {
    return new Promise<void>((resolve, reject) => {
      if (!this.server)
        return resolve()
      this.server.close((err) => {
        if (err) {
          this.logger.error(`[${this.name}] Error stopping server`, err)
          reject(err)
        }
        else {
          this.logger.info(`[${this.name}] Server stopped`)
          resolve()
        }
      })
    })
  }
}
