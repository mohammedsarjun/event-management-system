import { FakeUserRepository } from "../../mocks/FakeUserRepository.js";
import UserService from "../../../src/service/UserService.js";
import { userFixture } from "../../fixtures/user.fixture.js";
import { expect } from "chai";
import { USER_ERROR } from "../../../src/shared/constants/errorMessages.js";
const userService = new UserService(new FakeUserRepository());
describe("UserService", () => {
  let userRepository;
  let userService;
  beforeEach(() => {
      userRepository = new FakeUserRepository();
      userService = new UserService(userRepository);
  });

  it("should create a user and return the created user", async () => {
    const createdUser = await userService.createUser(userFixture);

    expect(createdUser).to.deep.equal(userFixture);
  });

  it("should throw if username already exists", async () => {

    await userRepository.createUser(userFixture);

    try {
      await userRepository.createUser(userFixture);
    } catch (err) {
      expect(err.message).to.equal(USER_ERROR.ALREADY_EXIST);
    }
  });


  it("should return all users data")
});
