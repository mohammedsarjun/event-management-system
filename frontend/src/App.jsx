import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Navbar from "./shared/components/Navbar/Navbar";
import Dropdown from "./ui/Dropdown";
import AppToaster from "./ui/Toaster";
import CreateEventForm from "./features/components/CreateEventForm/CreateEventForm";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <AppToaster />
      <Navbar></Navbar>
      <CreateEventForm></CreateEventForm>
    </>
  );
}

export default App;
