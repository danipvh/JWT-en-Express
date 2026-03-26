require('dotenv').config();
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const auth = require('./middlewares/auth');

const app = express();
app.use(express.json());

// "Base de datos" en memoria
const users = [];

// REGISTRO
app.post('/auth/register', async (req, res) => {
  const { email, password } = req.body;

  // validar campos
  if (!email || !password) {
    return res.status(400).json({
      ok: false,
      mensaje: 'Email y password son requeridos'
    });
  }

  // validar duplicado
  if (users.find(u => u.email === email)) {
    return res.status(409).json({
      ok: false,
      mensaje: 'Email ya registrado'
    });
  }

  // hash contraseña
  const passwordHash = await bcrypt.hash(password, 10);

  users.push({
    email,
    passwordHash,
    role: 'user'
  });

  return res.status(201).json({
    ok: true,
    mensaje: 'Usuario registrado'
  });
});

// LOGIN
app.post('/auth/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      ok: false,
      mensaje: 'Email y password son requeridos'
    });
  }

  const user = users.find(u => u.email === email);

  if (!user) {
    return res.status(401).json({
      ok: false,
      mensaje: 'Credenciales inválidas'
    });
  }

  const validPassword = await bcrypt.compare(password, user.passwordHash);

  if (!validPassword) {
    return res.status(401).json({
      ok: false,
      mensaje: 'Credenciales inválidas'
    });
  }

  // crear token
  const token = jwt.sign(
    {
      sub: email,
      email: user.email,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES || '15m' }
  );

  return res.status(200).json({
    ok: true,
    token
  });
});

// Ruta protegida
app.get('/api/perfil', auth, (req, res) => {
  res.json({
    ok: true,
    data: {
      email: req.user.email,
      role: req.user.role
    }
  });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});