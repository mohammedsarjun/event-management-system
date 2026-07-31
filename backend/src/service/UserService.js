import { toUserEntity, toUserResponse } from "../mappers/userMapper.js";
import { USER_ERROR } from "../shared/constants/errorMessages.js";
import { HttpStatus } from "../shared/constants/httpStatus.js";
import AppError from "../shared/errors/AppError.js";

class UserService {
  #userRepository;

  constructor(userRepository) {
    this.#userRepository = userRepository;
  }

  async createUser(userData) {
    const user = toUserEntity(userData);

    const isUserNameExist = await this.#userRepository.findByUserName(
      user.name,
    );

    if (isUserNameExist) {
      throw new AppError(USER_ERROR.ALREADY_EXIST, HttpStatus.CONFLICT);
    }
    return this.#userRepository.createUser(user);
  }

  async getUsers() {
    const users = await this.#userRepository.findUser();
    const usersResponse = toUserResponse(users);
    return usersResponse;
  }
}

export default UserService;
