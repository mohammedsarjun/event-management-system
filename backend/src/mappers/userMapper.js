function toUserEntity(userData) {
  return {
    name: userData.name,
  };
}

function toUserResponse(users){
  return users.map((user)=>({name:user.name}))
}

export { toUserEntity,toUserResponse };


