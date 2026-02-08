# Probar CRUD de Usuarios

## 1. Health Check

```bash
curl http://localhost:3000/health
```

## 2. Crear Usuario

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'
```

## 3. Listar Todos los Usuarios

```bash
curl http://localhost:3000/api/users
```

## 4. Obtener Usuario por ID

```bash
curl http://localhost:3000/api/users/1
```

## 5. Actualizar Usuario

```bash
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com"}'
```

## 6. Eliminar Usuario

```bash
curl -X DELETE http://localhost:3000/api/users/1
```

## 7. Probar Error 404

```bash
curl http://localhost:3000/api/users/999
```
