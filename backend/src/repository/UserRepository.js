import user from "../model/User.js"

class UserRepository{
    #model

    constructor(){
        this.#model=user
    }

    async createUser(userData){

        return await this.#model.create(userData)
    }

    async findUser(){
        return await this.#model.find()
    }

    async findByUserName(userName){
        return  this.#model.findOne({name:userName})
    }

    async findByUserId(userIds){
        return this.#model.find({
            _id:{$in:userIds}
        })
    }
}

export default UserRepository