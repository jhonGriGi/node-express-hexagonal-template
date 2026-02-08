import { inject, injectable } from 'tsyringe'
import type { EntryPoint } from '../entry-point.interface'
import { entryPointsConfig } from '../../config/entry-points.config'
import type { HealthCheckUseCase } from '../../shared/application/health-check.use-case'

@injectable()
export class GraphQLEntryPoint implements EntryPoint {
  name = 'GraphQL'

  constructor(
    @inject('HealthCheckUseCase') private healthCheckUseCase: HealthCheckUseCase,
  ) {}

  async start() {
    const { port } = entryPointsConfig.graphql
    console.log(`[${this.name}] Server ready at: http://localhost:${port}/graphql`)
    // TODO: Implementar GraphQL server con casos de uso inyectados
  }

  async stop() {
    console.log(`[${this.name}] Server stopped`)
    // TODO: Implementar cierre de GraphQL server
  }
}
