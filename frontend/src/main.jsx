import { createRoot } from "react-dom/client";
import "./index.css";
import reduxStore from "./app/store.js";
import { Provider } from "react-redux";
import { StrictMode } from "react";
import App from "./App.jsx";
createRoot(document.getElementById("root")).render(
  <Provider store={reduxStore}>
    <StrictMode>
      <App />
    </StrictMode>
  </Provider>,
);
