const prisma = require('../config/db');

const verTodos = async (req, res) => {
  try {
    const usuarios = await prisma.login.findMany({
      select: {
        login_id: true,
        username: true,
        lduser:   true
      },
      orderBy: { login_id: 'asc' }
    });

    res.json({
      total:    usuarios.length,
      usuarios: usuarios
    });
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({ mensaje: 'Error al obtener usuarios' });
  }
};

const verUno = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const usuario = await prisma.login.findUnique({
      where: { login_id: id }
    });

    if (!usuario) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    }

    const { password, ...usuarioSinPassword } = usuario;
    res.json(usuarioSinPassword);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al buscar usuario' });
  }
};

const agregar = async (req, res) => {
  try {
    const { username, password, lduser } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        mensaje: 'Username y password son requeridos'
      });
    }

    const existe = await prisma.login.findFirst({
      where: { username: username }
    });

    if (existe) {
      return res.status(400).json({
        mensaje: 'Ese username ya existe en la base de datos'
      });
    }

    const nuevo = await prisma.login.create({
      data: {
        username: username,
        password: password,
        lduser:   lduser ? parseInt(lduser) : null
      }
    });

    res.status(201).json({
      mensaje:  'Usuario creado exitosamente',
      login_id: nuevo.login_id,
      username: nuevo.username
    });
  } catch (error) {
    console.error('Error al crear usuario:', error);
    res.status(500).json({ mensaje: 'Error al crear usuario' });
  }
};

const actualizar = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { username, password, lduser } = req.body;

        // 1. Verificamos si el usuario existe
        const existe = await prisma.login.findUnique({
            where: { login_id: id }
        });

        if (!existe) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        }

        // 2. Preparamos los datos a actualizar
        const datosNuevos = {};
        if (username) datosNuevos.username = username;
        if (lduser !== undefined && lduser !== null) datosNuevos.lduser = parseInt(lduser);
        
        // Solo actualizamos password si el usuario escribió algo nuevo
        if (password && password.trim() !== "") {
            datosNuevos.password = password; 
        }

        // 3. Ejecutamos la actualización REAL
        const actualizado = await prisma.login.update({
            where: { login_id: id },
            data: datosNuevos
        });

        res.json({
            mensaje: 'Usuario actualizado correctamente',
            usuario: actualizado
        });
        
    } catch (error) {
        console.error('Error al actualizar:', error);
        res.status(500).json({ mensaje: 'Error interno del servidor', error: error.message });
    }
};

module.exports = { verTodos, verUno, agregar, actualizar };