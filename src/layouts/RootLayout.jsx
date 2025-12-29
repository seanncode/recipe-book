import { Outlet } from "react-router-dom";
import Navbar from "../pages/Navbar";

function RootLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default RootLayout;
