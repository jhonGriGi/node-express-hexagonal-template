# Container Node Archetype

Arquetipo para APIs Node.js con arquitectura hexagonal, DDD y TypeScript.

## Índice

1. [Requerimientos](#requerimientos)
2. [Instalación](#instalación)
3. [Arquitectura](#arquitectura)
4. [Dependency Injection](#dependency-injection)
5. [Desarrollo Local](#desarrollo-local)
6. [Docker Compose](#docker-compose)
7. [Variables de Entorno](#variables-de-entorno)
8. [CI/CD Pipeline](#cicd-pipeline)
9. [Testing](#testing)

---

## Requerimientos

### Software Necesario

- **Node.js**: >= 18.x
- **npm**: >= 9.x
- **Docker**: >= 24.x
- **Docker Compose**: >= 2.x
- **Git**: >= 2.x

### Verificar Instalación

```bash
node --version
npm --version
docker --version
docker compose version
git --version
```

---

## Instalación

### 1. Clonar Repositorio

```bash
git clone <repository-url>
cd container-node-archetype
```

### 2. Instalar Dependencias

```bash
npm install
```

### 3. Compilar TypeScript

```bash
npm run compile
```

### 4. Construir para Producción

```bash
npm run build
```

---

## Arquitectura

### Arquitectura Hexagonal + DDD

Este proyecto implementa **Arquitectura Hexagonal** (Ports & Adapters) combinada con **Domain-Driven Design**.

```
src/
├── contexts/              # Bounded Contexts (DDD)
│   └── user/
│       ├── domain/        # Entidades, Value Objects, Interfaces
│       ├── application/   # Casos de Uso (Use Cases)
│       └── infrastructure/# Implementaciones (Repositorios, etc)
├── entry-points/          # Adaptadores Primarios (IN)
│   └── api/
│       ├── controllers/   # Controladores REST
│       └── middlewares/   # Middlewares Express
├── shared/                # Código Compartido
│   ├── domain/           # Interfaces y Errores
│   ├── application/      # Casos de Uso Compartidos
│   └── infrastructure/   # Implementaciones Compartidas
└── config/               # Configuración y DI Container
```

### Principios Aplicados

- **Separation of Concerns**: Cada capa tiene una responsabilidad única
- **Dependency Inversion**: Las capas internas no conocen las externas
- **Single Responsibility**: Cada clase tiene una única razón para cambiar
- **Interface Segregation**: Interfaces específicas para cada caso de uso

### Flujo de Datos

```
HTTP Request → Controller → Use Case → Repository → Database
                    ↓           ↓           ↓
                Interface   Interface   Interface
```

---

## Dependency Injection

### Sistema de DI

Usamos **node-dependency-injection** con configuración YAML para gestionar dependencias.

### Archivo de Configuración

**`src/config/services.yaml`**

```yaml
services:
    # Repositorios
    UserRepository:
        class: ../contexts/user/infrastructure/in-memory-user.repository
        shared: true # Singleton

    # Casos de Uso
    ICreateUserUseCase:
        class: ../contexts/user/application/create-user
        arguments: ['@UserRepository', '@ILogger']

    # Controladores
    UserController:
        class: ../entry-points/api/controllers/user.controller
        arguments:
            - '@ICreateUserUseCase'
            - '@IGetUserUseCase'
```

### Agregar Nuevos Servicios

#### 1. Crear la Interfaz

```typescript
// src/contexts/product/application/product-use-cases.interface.ts
export interface ICreateProductUseCase {
    execute: (name: string, price: number) => Promise<Product>;
}
```

#### 2. Implementar la Clase

```typescript
// src/contexts/product/application/create-product.ts
export class CreateProductUseCase implements ICreateProductUseCase {
    constructor(
        private productRepository: ProductRepository,
        private logger: ILogger,
    ) {}

    async execute(name: string, price: number): Promise<Product> {
    // Lógica de negocio
    }
}
```

#### 3. Registrar en services.yaml

```yaml
services:
    ProductRepository:
        class: ../contexts/product/infrastructure/product.repository
        shared: true

    ICreateProductUseCase:
        class: ../contexts/product/application/create-product
        arguments: ['@ProductRepository', '@ILogger']
```

#### 4. Inyectar en el Controlador

```typescript
export class ProductController {
    constructor(
        private createProduct: ICreateProductUseCase,
    ) {}
}
```

### Ventajas del DI

- ✅ **Sin decoradores**: Código más limpio
- ✅ **Configuración declarativa**: Fácil de entender
- ✅ **Testeable**: Fácil mockear dependencias
- ✅ **Flexible**: Cambiar implementaciones sin tocar código

---

## Desarrollo Local

### Ejecutar en Modo Desarrollo

```bash
# Opción 1: Con Node directamente (requiere tsx)
npm install -D tsx
npm run dev

# Opción 2: Con Docker Compose
cd buildspec
docker compose -f docker-compose.dev.yml up --build
```

### Probar la API

```bash
# Health Check
curl http://localhost:3000/health

# Crear Usuario
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'

# Listar Usuarios
curl http://localhost:3000/api/users

# Obtener Usuario
curl http://localhost:3000/api/users/1

# Actualizar Usuario
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com"}'

# Eliminar Usuario
curl -X DELETE http://localhost:3000/api/users/1
```

---

## Docker Compose

### Estructura de Archivos

```
buildspec/
├── Dockerfile
├── docker-compose.dev.yml   # Desarrollo
└── docker-compose.prod.yml  # Producción
```

### Desarrollo

```bash
cd buildspec
docker compose -f docker-compose.dev.yml up --build -d

# Ver logs
docker compose -f docker-compose.dev.yml logs -f

# Detener
docker compose -f docker-compose.dev.yml down
```

### Producción

```bash
cd buildspec
docker compose -f docker-compose.prod.yml up --build -d

# Ver logs
docker compose -f docker-compose.prod.yml logs -f

# Detener
docker compose -f docker-compose.prod.yml down
```

### Configuración para Producción

#### 1. Actualizar docker-compose.prod.yml

```yaml
services:
    app:
        build:
            context: ..
            dockerfile: buildspec/Dockerfile
            target: runtime
        ports:
            - "${PORT:-3000}:3000"
        environment:
            - NODE_ENV=production
            - PORT=${PORT:-3000}
        restart: unless-stopped
        env_file:
            - ../.env.prod
        # Agregar health check
        healthcheck:
            test: [CMD, node, -e, "require('http').get('http://localhost:3000/health', (r) => process.exit(r.statusCode === 200 ? 0 : 1))"]
            interval: 30s
            timeout: 3s
            retries: 3
        # Limitar recursos
        deploy:
            resources:
                limits:
                    cpus: '1'
                    memory: 512M
                reservations:
                    cpus: '0.5'
                    memory: 256M
```

#### 2. Agregar Logging

```yaml
services:
    app:
        logging:
            driver: json-file
            options:
                max-size: 10m
                max-file: '3'
```

#### 3. Agregar Red Personalizada

```yaml
networks:
    app-network:
        driver: bridge

services:
    app:
        networks:
            - app-network
```

---

## Variables de Entorno

### Archivo .env.prod

Crear archivo `.env.prod` en la raíz del proyecto:

```bash
# Aplicación
NODE_ENV=production
PORT=3000

# Logging
LOG_LEVEL=info

# Base de Datos (ejemplo)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=myapp
DB_USER=user
DB_PASSWORD=password

# API Keys (ejemplo)
API_KEY=your-api-key-here
JWT_SECRET=your-jwt-secret-here
```

### Usar en Docker Compose

```yaml
services:
    app:
        env_file:
            - ../.env.prod
        environment:
            - NODE_ENV=${NODE_ENV}
            - PORT=${PORT}
```

### Variables Disponibles

| Variable    | Descripción          | Default       | Requerido |
| ----------- | -------------------- | ------------- | --------- |
| `NODE_ENV`  | Entorno de ejecución | `development` | No        |
| `PORT`      | Puerto del servidor  | `3000`        | No        |
| `LOG_LEVEL` | Nivel de logging     | `info`        | No        |

### Buenas Prácticas

- ✅ **Nunca commitear** archivos `.env` con valores reales
- ✅ **Usar secretos** para valores sensibles (AWS Secrets Manager, Vault)
- ✅ **Validar variables** al inicio de la aplicación
- ✅ **Documentar** todas las variables necesarias

---

## CI/CD Pipeline

### Requisitos del Pipeline

Un pipeline completo debe incluir:

#### 1. Build Stage

```yaml
# Ejemplo GitHub Actions
build:
    runs-on: ubuntu-latest
    steps:
        - uses: actions/checkout@v3
        - uses: actions/setup-node@v3
            with:
                node-version: '18'
        - run: npm ci
        - run: npm run compile
        - run: npm run build
```

#### 2. Test Stage

```yaml
test:
    runs-on: ubuntu-latest
    steps:
        - uses: actions/checkout@v3
        - uses: actions/setup-node@v3
        - run: npm ci
        - run: npm test
        - run: npm run lint
```

#### 3. Security Scan

```yaml
security:
    runs-on: ubuntu-latest
    steps:
        - uses: actions/checkout@v3
        - run: npm audit
        - uses: snyk/actions/node@master
            env:
                SNYK_TOKEN: ${{ secrets.SNYK_TOKEN }}
```

#### 4. Docker Build & Push

```yaml
docker:
    runs-on: ubuntu-latest
    steps:
        - uses: actions/checkout@v3
        - uses: docker/setup-buildx-action@v2
        - uses: docker/login-action@v2
            with:
                registry: ghcr.io
                username: ${{ github.actor }}
                password: ${{ secrets.GITHUB_TOKEN }}
        - uses: docker/build-push-action@v4
            with:
                context: .
                file: ./buildspec/Dockerfile
                push: true
                tags: ghcr.io/${{ github.repository }}:${{ github.sha }}
```

#### 5. Deploy Stage

```yaml
deploy:
    runs-on: ubuntu-latest
    needs: [build, test, docker]
    steps:
        - name: Deploy to Production
            run: |
                # Ejemplo: Deploy a AWS ECS, Kubernetes, etc.
                kubectl set image deployment/app app=ghcr.io/${{ github.repository }}:${{ github.sha }}
```

### Pipeline Completo (GitHub Actions)

```yaml
name: CI/CD Pipeline

on:
    push:
        branches: [main, develop]
    pull_request:
        branches: [main]

jobs:
    test:
        runs-on: ubuntu-latest
        steps:
            - uses: actions/checkout@v3
            - uses: actions/setup-node@v3
                with:
                    node-version: '18'
            - run: npm ci
            - run: npm run compile
            - run: npm test
            - run: npm run lint

    build-docker:
        needs: test
        runs-on: ubuntu-latest
        steps:
            - uses: actions/checkout@v3
            - uses: docker/build-push-action@v4
                with:
                    context: .
                    file: ./buildspec/Dockerfile
                    push: true
                    tags: myregistry/app:${{ github.sha }}

    deploy:
        needs: build-docker
        runs-on: ubuntu-latest
        if: github.ref == 'refs/heads/main'
        steps:
            - name: Deploy to Production
                run: echo "Deploy to production"
```

### Checklist del Pipeline

- ✅ **Linting**: ESLint
- ✅ **Tests**: Jest con coverage > 80%
- ✅ **Security**: npm audit, Snyk
- ✅ **Build**: Compilación TypeScript
- ✅ **Docker**: Build y push de imagen
- ✅ **Deploy**: Despliegue automático
- ✅ **Rollback**: Estrategia de rollback
- ✅ **Notifications**: Slack/Email en fallos

---

## Testing

### Ejecutar Tests

```bash
# Todos los tests
npm test

# Con coverage
npm run test:coverage

# Watch mode
npm test -- --watch

# Test específico
npm test -- user.controller.test.ts
```

### Estructura de Tests

```
tests/
├── contexts/
│   └── user/
│       ├── domain/
│       ├── application/
│       └── infrastructure/
├── entry-points/
│   └── api/
└── shared/
```

### Coverage Actual

- **Total**: 97.05%
- **Statements**: 97.05%
- **Branches**: 95.71%
- **Functions**: 97.61%

### Escribir Tests

```typescript
import { CreateUserUseCase } from '@contexts/user/application/create-user';
import { describe, expect, it, jest } from '@jest/globals';

describe('createuserusecase', () => {
    it('should create user successfully', async () => {
        const mockRepository = {
            create: jest.fn().mockResolvedValue(user),
            // ...
        };

        const useCase = new CreateUserUseCase(mockRepository, mockLogger);
        const result = await useCase.execute('John', 'john@example.com');

        expect(result.name).toBe('John');
    });
});
```

---

## Comandos Útiles

```bash
# Desarrollo
npm run dev              # Ejecutar en modo desarrollo
npm run build            # Construir para producción
npm start                # Ejecutar build de producción

# Testing
npm test                 # Ejecutar tests
npm run test:coverage    # Tests con coverage

# Linting
npm run lint             # Verificar código
npm run lint:fix         # Corregir automáticamente

# Docker
docker compose -f buildspec/docker-compose.dev.yml up    # Dev
docker compose -f buildspec/docker-compose.prod.yml up   # Prod
```

---

## Contribuir

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/amazing-feature`)
3. Commit cambios (`git commit -m 'Add amazing feature'`)
4. Push a la rama (`git push origin feature/amazing-feature`)
5. Abre un Pull Request

---

## Licencia

MIT

---

## Autor

Jhon Darwin Grisales Giraldo
