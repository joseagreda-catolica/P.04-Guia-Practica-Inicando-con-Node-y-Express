import { Router } from 'express';
import {
  getAllUsers,
  getUserByEmail,
  getBuscarNombre,
  postCrearUsuario,
  actualizarUsuario,
  eliminarUsuario,
} from '../services/usersServices.js';

const router = Router();

// GET - Obtener todos los usuarios
router.get('/', async (req, res) => {
  try {
    const users = await getAllUsers();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener usuarios', details: error.message });
  }
});

// GET - Obtener usuario por email
router.get('/email/:email', async (req, res) => {
  try {
    const user = await getUserByEmail(req.params.email);
    if (!user) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener usuario', details: error.message });
  }
});

// GET - Buscar usuarios por nombre
router.get('/buscar/:nombre', async (req, res) => {
  try {
    const users = await getBuscarNombre(req.params.nombre);
    if (users.length === 0) {
      return res.status(404).json({ error: 'No se encontraron usuarios' });
    }
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Error al buscar usuarios', details: error.message });
  }
});

// POST - Crear nuevo usuario
router.post('/', async (req, res) => {
  try {
    const { nombre, documento, carnet, email, contrasenia, bloqueado, activo } = req.body;

    // Validación básica
    if (!nombre || !email) {
      return res.status(400).json({ error: 'El nombre y email son requeridos' });
    }

    const newUser = await postCrearUsuario(nombre, documento, carnet, email, contrasenia, bloqueado, activo);
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear usuario', details: error.message });
  }
});

// PUT - Actualizar usuario
router.put('/:id_usuario', async (req, res) => {
  try {
    const { id_usuario } = req.params;
    const { nombre, documento, carnet, email, contrasenia, bloqueado, activo } = req.body;

    if (!nombre || !email) {
      return res.status(400).json({ error: 'El nombre y email son requeridos' });
    }

    const updatedUser = await actualizarUsuario(id_usuario, nombre, documento, carnet, email, contrasenia, bloqueado, activo);
    if (!updatedUser) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar usuario', details: error.message });
  }
});

// DELETE - Eliminar usuario
router.delete('/:id_usuario', async (req, res) => {
  try {
    const { id_usuario } = req.params;

    const deletedUser = await eliminarUsuario(id_usuario);
    if (!deletedUser) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    res.json({ message: 'Usuario eliminado correctamente', user: deletedUser });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar usuario', details: error.message });
  }
});

export default router;
