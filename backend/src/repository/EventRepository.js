import event from "../model/Event.js"


class EventRepository{

    #model
    constructor(){
        this.#model=event
    }

    async createEvent(eventData){
        return this.#model.create(eventData)
    }

    async findByEventId(eventId){
        return this.#model.findById(eventId).populate("participants")
    }

    async findByUserId(userId){
        return this.#model.find({participants:{$in:userId}}).populate("participants")
    }

    async updateEvent(eventId,events){
        return this.#model.findByIdAndUpdate(eventId,events)
    }
}

export default EventRepository