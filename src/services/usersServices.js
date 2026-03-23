import pool from './db.js';

// Obtener todos los usuarios
export const getAllUsers = async () => {
  try {
    const result = await pool.query('SELECT * FROM usuarios');
    return result.rows;
  } catch (error) {
    throw error;
  }
};

// Obtener usuario por email
export const getUserByEmail = async (email) => {
  try {
    const result = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);
    return result.rows[0];
  } catch (error) {
    throw error;
  }
};

// Buscar usuario por nombre
export const getBuscarNombre = async (nombre) => {
  try {
    const result = await pool.query(
      'SELECT * FROM usuarios WHERE nombre ILIKE $1',
      [`%${nombre}%`]
    );
    return result.rows;
  } catch (error) {
    throw error;
  }
};

// Crear nuevo usuario
export const postCrearUsuario = async (nombre, documento, carnet, email, contrasenia, bloqueado, activo) => {
  try {
    const result = await pool.query(
      'INSERT INTO usuarios (nombre, documento, carnet, email, contrasenia, bloqueado, activo) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [nombre, documento, carnet, email, contrasenia, bloqueado || null, activo || 'A']
    );
    return result.rows[0];
  } catch (error) {
    throw error;
  }
};

// Actualizar usuario
export const actualizarUsuario = async (id_usuario, nombre, documento, carnet, email, contrasenia, bloqueado, activo) => {
  try {
    const result = await pool.query(
      'UPDATE usuarios SET nombre = $1, documento = $2, carnet = $3, email = $4, contrasenia = $5, bloqueado = $6, activo = $7 WHERE id_usuario = $8 RETURNING *',
      [nombre, documento, carnet, email, contrasenia, bloqueado || null, activo || 'A', id_usuario]
    );
    return result.rows[0];
  } catch (error) {
    throw error;
  }
};

// Eliminar usuario
export const eliminarUsuario = async (id_usuario) => {
  try {
    const result = await pool.query('DELETE FROM usuarios WHERE id_usuario = $1 RETURNING *', [id_usuario]);
    return result.rows[0];
  } catch (error) {
    throw error;
  }
};
