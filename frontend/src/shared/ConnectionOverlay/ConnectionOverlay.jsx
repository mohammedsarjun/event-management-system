import { useSelector } from "react-redux";
import useConnectionManager from "../hooks/useConnectionManager";
import "./ConnectionOverlay.css"
function ConnectionOverlay() {
  useConnectionManager();
  const isServerReachable = useSelector(
    (state) => state.connection.isServerReachable,
  );
  console.log(isServerReachable)

  if (isServerReachable) return null;

  return (
    <div className="connection-overlay">
  <div className="connection-card">
    <div className="spinner"></div>

    <h2>Connecting...</h2>
    <p>Trying to reach the server.</p>
  </div>
</div>
  );
}

export default ConnectionOverlay;
