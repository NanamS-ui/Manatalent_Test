const pool = require("../config/db");
const UserEntity = require("../models/UserEntity");
const UserService = require("./UserService");
const EntityService = require("./EntityService");

class UserEntityService {
  async create(id_user, id_entity) {
    const connection = await pool.getConnection();
    try {
      const user = await UserService.getById(id_user);
      if (!user) {
        throw new Error("L'utilisateur n'existe pas");
      }

      const entity = await EntityService.getById(id_entity);
      if (!entity) {
        throw new Error("L'entité n'existe pas");
      }

      await connection.execute(
        "INSERT INTO UserEntity (id_user, id_entity) VALUES (?, ?)",
        [id_user, id_entity]
      );

      return new UserEntity(id_entity, id_user);
    } finally {
      connection.release();
    }
  }

  async getAll() {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute("SELECT * FROM UserEntityView");
      return rows;
    } finally {
      connection.release();
    }
  }

  async getById(id_entity, id_user) {
    const connection = await pool.getConnection();
    try {
      const [rows] = await connection.execute(
        "SELECT * FROM UserEntityView WHERE id_entity = ? AND id_user = ?",
        [id_entity, id_user]
      );
      if (rows.length === 0) {
        return null;
      }
      return rows[0];
    } finally {
      connection.release();
    }
  }

  async update(id_entity, id_user, newIdEntity, newIdUser) {
    const connection = await pool.getConnection();
    try {
      const user = await UserService.getById(newIdUser);
      if (!user) {
        throw new Error("Le nouvel utilisateur n'existe pas");
      }

      const entity = await EntityService.getById(newIdEntity);
      if (!entity) {
        throw new Error("La nouvelle entité n'existe pas");
      }

      await connection.execute(
        "DELETE FROM UserEntity WHERE id_entity = ? AND id_user = ?",
        [id_entity, id_user]
      );

      const [result] = await connection.execute(
        "INSERT INTO UserEntity (id_user, id_entity) VALUES (?, ?)",
        [newIdUser, newIdEntity]
      );

      if (result.affectedRows === 0) {
        return null;
      }

      return new UserEntity(newIdEntity, newIdUser);
    } finally {
      connection.release();
    }
  }

  async delete(id_entity, id_user) {
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.execute(
        "DELETE FROM UserEntity WHERE id_entity = ? AND id_user = ?",
        [id_entity, id_user]
      );
      return result.affectedRows > 0;
    } finally {
      connection.release();
    }
  }
}

module.exports = new UserEntityService();
