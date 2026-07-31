function toUserEntity(userData) {
  return {
    name: userData.name,
  };
}

function toUserResponse(users) {
  return users.map((user) => ({ userId: user._id, name: user.name }));
}

export { toUserEntity, toUserResponse };
