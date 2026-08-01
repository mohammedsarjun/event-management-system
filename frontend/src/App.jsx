import { useState } from "react";
import "./App.css";
import { useDispatch } from "react-redux";
import useLoadUsers from "./features/hooks/users/userLoadUsers";
import useFetchEvents from "./features/hooks/events/useFetchEvent";
import AppToaster from "./ui/Toaster";
import Navbar from "./shared/Navbar/components/Navbar";
import EventPage from "./features/pages/Event";
import ConnectionOverlay from "./shared/ConnectionOverlay/ConnectionOverlay";
function App() {
  const [count, setCount] = useState(0);
  const dispatch = useDispatch();
  useLoadUsers();
  useFetchEvents();
  return (
    <>
    <ConnectionOverlay/>
      <AppToaster />
      <Navbar></Navbar>
      <EventPage></EventPage>
    </>
  );
}

export default App;
