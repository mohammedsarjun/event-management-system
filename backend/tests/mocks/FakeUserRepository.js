import user from "../../src/model/User.js";

export class FakeUserRepository {
  constructor() {
    this.users = [];
  }

  createUser(userData) {
    this.users.push(userData);
    return userData;
  }

  findByUserName(userName) {
    return this.users.find((user) => user.name == userName);
  }

  async findByUserId(userId) {
    return this.users;
  }
}
