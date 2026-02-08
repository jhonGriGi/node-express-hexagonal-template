import { ContainerBuilder, YamlFileLoader } from 'node-dependency-injection'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const container = new ContainerBuilder()
const loader = new YamlFileLoader(container)

loader.load(join(__dirname, 'services.yaml'))

export { container }
