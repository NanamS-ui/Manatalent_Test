const pool = require("../config/db");
const Entity = require("../models/Entity");

class EntityService {
  async create(name) {
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.execute(
        "INSERT INTO Entity (name) VALUES (?)",
        [name]
      );
      return new Entity(result.insertId, name);
    } finally {
      connection.release();
    }
  }

  async getAll() {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute("SELECT * FROM Entity");
      return rows.map((row) => Entity.fromRow(row));
    } finally {
      connection.release();
    }
  }

  async getById(id) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute(
        "SELECT * FROM Entity WHERE id_entity = ?",
        [id]
      );
      if (rows.length === 0) {
        return null;
      }
      return Entity.fromRow(rows[0]);
    } finally {
      connection.release();
    }
  }

  async update(id, name) {
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.execute(
        "UPDATE Entity SET name = ? WHERE id_entity = ?",
        [name, id]
      );
      if (result.affectedRows === 0) {
        return null;
      }
      return new Entity(id, name);
    } finally {
      connection.release();
    }
  }

  async delete(id) {
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.execute(
        "DELETE FROM Entity WHERE id_entity = ?",
        [id]
      );
      return result.affectedRows > 0;
    } finally {
      connection.release();
    }
  }
}

module.exports = new EntityService();
