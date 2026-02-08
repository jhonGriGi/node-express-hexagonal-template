import { setupDependencies } from './config/di-container'
import { getEnabledEntryPoints } from './entry-points'
import type { EntryPoint } from './entry-points/entry-point.interface'

const entryPoints: EntryPoint[] = []

async function startApplication() {
  try {
    // Configurar DI container
    setupDependencies()

    const enabledEntryPoints = getEnabledEntryPoints()

    if (enabledEntryPoints.length === 0) {
      console.error('No entry points enabled. Check your configuration.')
      process.exit(1)
    }

    for (const entryPoint of enabledEntryPoints) {
      await entryPoint.start()
      entryPoints.push(entryPoint)
    }

    console.log('Application started successfully')
  }
  catch (error) {
    console.error('Failed to start application:', error)
    process.exit(1)
  }
}

async function stopApplication() {
  console.log('Shutting down gracefully...')
  for (const entryPoint of entryPoints) {
    await entryPoint.stop()
  }
  process.exit(0)
}

process.on('SIGTERM', stopApplication)
process.on('SIGINT', stopApplication)

startApplication()
