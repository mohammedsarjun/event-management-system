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
}

export default EventRepository