class UserEntity {
  constructor(id_entity, id_user) {
    this.id_entity = id_entity;
    this.id_user = id_user;
  }

  static fromRow(row) {
    return new UserEntity(row.id_entity, row.id_user);
  }

  toJSON() {
    return {
      id_entity: this.id_entity,
      id_user: this.id_user,
    };
  }
}

module.exports = UserEntity;
