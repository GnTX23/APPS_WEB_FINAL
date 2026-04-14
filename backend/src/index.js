require('dotenv').config();

const express = require('express');
const cors    = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: 'http://localhost:4200', 
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const authRoutes     = require('./routes/authRoutes');
const usuariosRoutes = require('./routes/usuariosRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuariosRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    estado: 'Servidor corriendo OK',
    hora: new Date().toLocaleString('es-MX'),
    base_datos: 'logindatabase'
  });
});

app.listen(PORT, () => {
  console.log('═══════════════════════════════════════');
  console.log(`✅ Servidor corriendo en:`);
  console.log(`   http://localhost:${PORT}`);
  console.log(`   BD: logindatabase`);
  console.log('═══════════════════════════════════════');
});