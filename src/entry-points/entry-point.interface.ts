export interface EntryPoint {
  name: string
  start: () => Promise<void>
  stop: () => Promise<void>
}
