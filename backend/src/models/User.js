class User {
  constructor(id_user, username, email, password) {
    this.id_user = id_user;
    this.username = username;
    this.email = email;
    this.password = password;
  }

  static fromRow(row) {
    return new User(row.id_user, row.username, row.email, row.password);
  }

  toJSON() {
    return {
      id_user: this.id_user,
      username: this.username,
      email: this.email,
      password: this.password,
    };
  }
}

module.exports = User;
