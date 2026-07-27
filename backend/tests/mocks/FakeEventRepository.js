export class FakeEventRepository {

    constructor(){

    }
    
  createEvent(event) {
   return event
  }

   async findByEventId(id) {
    return this.event;
  }
}