import { asyncHandler } from "../middleware/asyncHandler.js";
import { HttpStatus } from "../shared/constants/httpStatus.js";
import { USER_SUCCESS } from "../shared/constants/successMessages.js";
class UserController {
  #userService;

  constructor(userService) {
    this.#userService = userService;
  }

  createUser = asyncHandler(async (req, res) => {
    const createdUser = await this.#userService.createUser(req.body);

    res.status(HttpStatus.CREATED).json({
      success: true,
      data:createdUser,
      message: USER_SUCCESS.CREATED,
    });
  });

  getUser = asyncHandler(async (req, res) => {
    const users = await this.#userService.getUsers();
    console.log(users)
    res.status(HttpStatus.CREATED).json({
      success: true,
      data:users,
      message: USER_SUCCESS.FETCH_SUCCESS,
    });
  });
}

export default UserController;
