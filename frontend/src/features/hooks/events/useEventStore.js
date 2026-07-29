import { useDispatch, useSelector } from "react-redux";
import { addEvent, editEvent } from "../../../store/eventSlice";

export function useEventStore() {
  const dispatch = useDispatch();
  const selectedUser = useSelector((state) => state.users.selectedUser);
  return {
    addEvent: (event) => {

 

      const user = event.participants.find(
        (participant) => participant.participantId == selectedUser,
      );
      if (user) {
        dispatch(addEvent(event));
      }
    },
    updateEvent: (event) => {
      console.log(event)
      console.log("above dipatch")
      dispatch(editEvent(event)
    )
  },
    deleteEvent: (id) => dispatch(deleteEventAction(id)),
  };
}
