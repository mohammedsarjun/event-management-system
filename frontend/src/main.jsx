import { createRoot } from "react-dom/client";
import "./index.css";
import reduxStore from "./app/store.js";
import { Provider } from "react-redux";
import { StrictMode } from "react";
import App from "./App.jsx";
import ErrorBoundary from "./shared/ErrorBoundary/ErrorBoundary";
createRoot(document.getElementById("root")).render(
  <ErrorBoundary>
    <Provider store={reduxStore}>
      <StrictMode>
        <App />
      </StrictMode>
    </Provider>
  </ErrorBoundary>,
);
