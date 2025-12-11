class Entity {
  constructor(id_entity, name) {
    this.id_entity = id_entity;
    this.name = name;
  }

  static fromRow(row) {
    return new Entity(row.id_entity, row.name);
  }

  toJSON() {
    return {
      id_entity: this.id_entity,
      name: this.name,
    };
  }
}

module.exports = Entity;
