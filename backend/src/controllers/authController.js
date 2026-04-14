const prisma = require('../config/db');
const jwt    = require('jsonwebtoken');

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const usuario = await prisma.login.findFirst({
      where: {
        username: username,
        password: password
      }
    });

    if (!usuario) {
      return res.status(401).json({
        mensaje: 'Usuario o contraseña incorrectos'
      });
    }

    const token = jwt.sign(
      { login_id: usuario.login_id, username: usuario.username },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({
      mensaje: 'Login exitoso',
      token: token,
      usuario: {
        login_id: usuario.login_id,
        username: usuario.username
      }
    });

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ mensaje: 'Error interno del servidor' });
  }
};

const perfil = async (req, res) => {
  res.json({
    mensaje: 'Token válido',
    usuario: req.usuario
  });
};

module.exports = { login, perfil };