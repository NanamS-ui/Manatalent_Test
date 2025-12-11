CREATE TABLE Entity(
   id_entity INT auto_increment,
   name VARCHAR(50)  NOT NULL,
   PRIMARY KEY(id_entity)
);

CREATE TABLE User_(
   id_user INT auto_increment,
   username VARCHAR(50)  NOT NULL,
   email VARCHAR(50)  NOT NULL,
   password TEXT NOT NULL,
   PRIMARY KEY(id_user)
);

CREATE TABLE UserEntity(
   id_entity INT,
   id_user INT,
   PRIMARY KEY(id_entity, id_user),
   FOREIGN KEY(id_entity) REFERENCES Entity(id_entity),
   FOREIGN KEY(id_user) REFERENCES User_(id_user)
);

CREATE VIEW UserEntityView AS
SELECT 
  ue.id_entity,
  ue.id_user,
  u.username,
  u.email,
  e.name as entity_name
FROM UserEntity ue
INNER JOIN User_ u ON ue.id_user = u.id_user
INNER JOIN Entity e ON ue.id_entity = e.id_entity;
