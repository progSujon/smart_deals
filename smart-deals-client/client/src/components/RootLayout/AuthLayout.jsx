import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";

const AuthLayout = () => {
  return (
    <div className="">
      <Navbar />
      <Outlet />
    </div>
  );
};

export default AuthLayout;