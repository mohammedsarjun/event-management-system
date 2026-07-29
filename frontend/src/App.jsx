import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Navbar from "./shared/Navbar/components/Navbar";
import Dropdown from "./ui/Dropdown";
import AppToaster from "./ui/Toaster";
import CreateEventForm from "./features/components/events/CreateEventForm/CreateEventForm";
import { useDispatch } from "react-redux";

import { useEffect } from "react";
import { getAllUsers } from "./services/userService";
import toast from "react-hot-toast";
import { setUser } from "./store/userSlice";
import useLoadUsers from "./features/hooks/users/userLoadUsers";
import EventDetail from "./features/components/events/EventDetail/EventDetail";
import EventPage from "./features/pages/Event";
import useFetchEvents from "./features/hooks/events/useFetchEvent";
import EditEventForm from "./features/components/events/EditEventForm/EditEventForm";
function App() {
  const [count, setCount] = useState(0);
  const dispatch = useDispatch()
  useLoadUsers()
  useFetchEvents()

  return (
    <>
   
        <AppToaster />
        <Navbar></Navbar>
        <EventPage></EventPage>
        

    </>
  );
}

export default App;
