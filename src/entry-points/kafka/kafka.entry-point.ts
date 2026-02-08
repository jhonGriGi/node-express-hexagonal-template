import { injectable } from 'tsyringe'
import type { EntryPoint } from '../entry-point.interface'
import { entryPointsConfig } from '../../config/entry-points.config'

@injectable()
export class KafkaEntryPoint implements EntryPoint {
  name = 'Kafka'

  async start() {
    const { brokers } = entryPointsConfig.kafka
    console.log(`[${this.name}] Consumer connected to: ${brokers.join(', ')}`)
    // TODO: Implementar Kafka consumer con casos de uso inyectados
  }

  async stop() {
    console.log(`[${this.name}] Consumer disconnected`)
    // TODO: Implementar cierre de Kafka consumer
  }
}
