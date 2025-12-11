const pool = require("../config/db");
const User = require("../models/User");

class UserService {
  async create(username, email, password) {
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.execute(
        "INSERT INTO User_ (username, email, password) VALUES (?, ?, ?)",
        [username, email, password]
      );
      return new User(result.insertId, username, email, password);
    } finally {
      connection.release();
    }
  }

  async getAll() {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute("SELECT * FROM User_");
      return rows.map((row) => User.fromRow(row));
    } finally {
      connection.release();
    }
  }

  async getById(id) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute(
        "SELECT * FROM User_ WHERE id_user = ?",
        [id]
      );
      if (rows.length === 0) {
        return null;
      }
      return User.fromRow(rows[0]);
    } finally {
      connection.release();
    }
  }

  async update(id, username, email, password) {
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.execute(
        "UPDATE User_ SET username = ?, email = ?, password = ? WHERE id_user = ?",
        [username, email, password, id]
      );
      if (result.affectedRows === 0) {
        return null;
      }
      return new User(id, username, email, password);
    } finally {
      connection.release();
    }
  }

  async delete(id) {
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.execute(
        "DELETE FROM User_ WHERE id_user = ?",
        [id]
      );
      return result.affectedRows > 0;
    } finally {
      connection.release();
    }
  }
}

module.exports = new UserService();
