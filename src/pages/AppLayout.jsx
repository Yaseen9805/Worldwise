import Map from "../Components/Map";
import Sidebar from "../Components/Sidebar";
import User from "../Components/User";
import styles from "./AppLayout.module.css";
import ProtectedRoute from "./ProtectedRoute";
function AppLayout() {
  return (
    <ProtectedRoute>
      <div className={styles.app}>
        <Sidebar />
        <Map />
        <User />
      </div>
    </ProtectedRoute>
  );
}

export default AppLayout;
