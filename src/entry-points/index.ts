import { container } from '../config/di-container'
import { ApiEntryPoint } from './api/api.entry-point'
import { GraphQLEntryPoint } from './graphql/graphql.entry-point'
import { KafkaEntryPoint } from './kafka/kafka.entry-point'
import { entryPointsConfig } from '../config/entry-points.config'
import type { EntryPoint } from './entry-point.interface'

export function getEnabledEntryPoints(): EntryPoint[] {
  const entryPoints: EntryPoint[] = []

  if (entryPointsConfig.api.enabled)
    entryPoints.push(container.resolve(ApiEntryPoint))

  if (entryPointsConfig.graphql.enabled)
    entryPoints.push(container.resolve(GraphQLEntryPoint))

  if (entryPointsConfig.kafka.enabled)
    entryPoints.push(container.resolve(KafkaEntryPoint))

  return entryPoints
}
