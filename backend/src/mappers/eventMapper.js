function toEventEntity(eventData,startsAt,endsAt){

    return {
        title:eventData.title,
        participants:eventData.participants,
        timezone:eventData.timezone,
        startsAt,
        endsAt,
    }
}

function toEventResponse(event){
  return {
    _id:event._id,
    title:event.title,
    startsAt:event.startsAt,
    endsAt:event.endsAt,
    timezone:event.timezone,
    participants:event.participants.map((participant)=>({
        name:participant.name,
        participantId:participant._id
    })),
    createdAt:event.createdAt,
    updatedAt:event.updatedAt
  }
}

export {toEventEntity,toEventResponse}