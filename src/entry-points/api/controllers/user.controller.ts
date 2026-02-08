import type { Request, Response, Router } from 'express'
import { Router as createRouter } from 'express'
import { inject, injectable } from 'tsyringe'
import { CreateUserUseCase } from '@contexts/user/application/create-user'
import { GetUserUseCase } from '@contexts/user/application/get-user'
import { GetAllUsersUseCase } from '@contexts/user/application/get-all-users'
import { UpdateUserUseCase } from '@contexts/user/application/update-user'
import { DeleteUserUseCase } from '@contexts/user/application/delete-user'
import { asyncHandler } from '../middlewares/async-handler'

@injectable()
export class UserController {
  public router: Router

  constructor(
    @inject('CreateUserUseCase') private createUser: CreateUserUseCase,
    @inject('GetUserUseCase') private getUser: GetUserUseCase,
    @inject('GetAllUsersUseCase') private getAllUsers: GetAllUsersUseCase,
    @inject('UpdateUserUseCase') private updateUser: UpdateUserUseCase,
    @inject('DeleteUserUseCase') private deleteUser: DeleteUserUseCase,
  ) {
    this.router = createRouter()
    this.setupRoutes()
  }

  private setupRoutes() {
    this.router.post('/', asyncHandler(this.create.bind(this)))
    this.router.get('/', asyncHandler(this.getAll.bind(this)))
    this.router.get('/:id', asyncHandler(this.getById.bind(this)))
    this.router.put('/:id', asyncHandler(this.update.bind(this)))
    this.router.delete('/:id', asyncHandler(this.delete.bind(this)))
  }

  private async create(req: Request, res: Response) {
    const { name, email } = req.body
    const user = await this.createUser.execute(name, email)
    res.status(201).json(user)
  }

  private async getAll(req: Request, res: Response) {
    const users = await this.getAllUsers.execute()
    res.json(users)
  }

  private async getById(req: Request, res: Response) {
    const user = await this.getUser.execute(req.params.id as string)
    res.json(user)
  }

  private async update(req: Request, res: Response) {
    const { name, email } = req.body
    const user = await this.updateUser.execute(req.params.id as string, name, email)
    res.json(user)
  }

  private async delete(req: Request, res: Response) {
    await this.deleteUser.execute(req.params.id as string)
    res.status(204).send()
  }
}
