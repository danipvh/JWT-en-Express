# 🔐 API de Autenticación con JWT (Node.js + Express)

## 📌 Descripción

Este proyecto implementa un sistema de **autenticación y autorización usando JWT** en un servidor Express.

Permite:

* Registrar usuarios
* Iniciar sesión (login)
* Generar tokens JWT
* Proteger rutas con middleware

---

## ⚙️ Tecnologías utilizadas

* Node.js
* Express
* jsonwebtoken
* bcryptjs
* dotenv

---

## 📁 Instalación

1. Clonar repositorio o descargar proyecto

2. Instalar dependencias:

```
npm install
```

3. Crear archivo `.env` en la raíz:

```
PORT=3000
JWT_SECRET=super_clave_ultra_secreta
JWT_EXPIRES=15m
```

4. Ejecutar servidor:

```
npm run dev
```

---

## 🚀 Endpoints

### 🔹 Registro

**POST** `/auth/register`

Body:

```json
{
  "email": "demo@mail.com",
  "password": "123456"
}
```

Respuesta:

```json
{
  "ok": true,
  "mensaje": "Usuario registrado"
}
```

---

### 🔹 Login

**POST** `/auth/login`

Body:

```json
{
  "email": "demo@mail.com",
  "password": "123456"
}
```

Respuesta:

```json
{
  "ok": true,
  "token": "JWT_TOKEN"
}
```

---

### 🔹 Ruta protegida

**GET** `/api/perfil`

Headers:

```
Authorization: Bearer JWT_TOKEN
```

Respuesta:

```json
{
  "ok": true,
  "data": {
    "email": "demo@mail.com",
    "role": "user"
  }
}
```

---

## 🔒 Middleware de autenticación

Se utiliza un middleware que:

1. Lee el header `Authorization`
2. Verifica el token JWT
3. Extrae los datos del usuario
4. Permite o bloquea el acceso

---

## ❌ Manejo de errores

| Código | Descripción                               |
| ------ | ----------------------------------------- |
| 400    | Datos faltantes                           |
| 401    | Token inválido o credenciales incorrectas |
| 403    | Sin permisos                              |
| 409    | Usuario ya existe                         |

---

## 🧪 Pruebas

Se recomienda usar **Thunder Client** o **Postman**.

Pasos:

1. Registrar usuario
2. Hacer login
3. Copiar token
4. Usar token en headers para acceder a `/api/perfil`

---

## 📌 Notas

* El token se envía en el header `Authorization`
* Las contraseñas se almacenan encriptadas
* El token expira según configuración

---