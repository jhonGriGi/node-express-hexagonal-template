import express from 'express'
import { container } from '../../config/di-container'
import { UserController } from './controllers/user.controller'
import { errorHandler } from './middlewares/error-handler'

export function createApp() {
  const app = express()

  // Middlewares
  app.use(express.json())
  app.use(express.urlencoded({ extended: true }))

  // Health check
  app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() })
  })

  // Routes
  const userController = container.resolve(UserController)
  app.use('/api/users', userController.router)

  // Error handler (debe ir al final)
  app.use(errorHandler)

  return app
}
