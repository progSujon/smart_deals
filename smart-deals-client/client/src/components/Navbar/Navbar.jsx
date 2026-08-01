import React, { useContext, useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";

const Navbar = () => {
  const { user, signInWithGoogle, logOut } = useContext(AuthContext);
  const [username, setUsername] = useState("");

  // useEffect(() => {
  //     if (!user?.displayName && user?.email) {
  //         setUsername(user.email.split("@")[0]);
  //     }
  // }, [user]);

  useEffect(() => {
    if (!user?.displayName && user?.email) {
      fetch(`http://localhost:3000/users?email=${user.email}`)
        .then((res) => res.json())
        .then((data) => setUsername(data.name));
      // setUsername(user.email.split("@")[0]);
    }
  }, [user]);

  const handleLogOut = () => {
    logOut()
      .then(() => {
        console.log("Logged Out");
      })
      .catch((err) => console.log(err));
  };

  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>

      <li>
        <NavLink to="/allProducts">All Products</NavLink>
      </li>

      {user && (
        <>
          <li>
            <NavLink to="/myProducts">My Products</NavLink>
          </li>

          <li>
            <NavLink to="/myBids">My Bids</NavLink>
          </li>
          <li>
            <NavLink to="/createProduct">Create Product</NavLink>
          </li>
        </>
      )}
    </>
  );
  console.log("for check displayName", user?.displayName);
  console.log("for check name", name);
  return (
    <div className="navbar bg-base-100 shadow-sm px-4">
      {/* Navbar Start */}
      <div className="navbar-start">
        <div className="dropdown">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost text-2xl lg:hidden"
          >
            ☰
          </div>

          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            {links}
          </ul>
        </div>

        <Link to="/" className="text-3xl font-bold">
          Smart <span className="text-primary">Deals</span>
        </Link>
      </div>

      {/* Navbar Center */}

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 text-[16px]">{links}</ul>
      </div>

      {/* Navbar End */}

      <div className="navbar-end">
        {user ? (
          <div className="dropdown dropdown-end ">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                <img
                  src={
                    user?.photoURL ||
                    "https://i.ibb.co.com/KcsLGPp9/empty-user.jpg"
                  }
                  alt={user?.displayName}
                />
              </div>
            </div>

            <ul
              tabIndex={0}
              className="bg-primary menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-60"
            >
              <li className="pointer-events-none">
                <div className="flex flex-col">
                  <span className="font-bold text-[16px] flex gap-2 h-10 items-center">
                    <img className="w-10 h-10 border rounded-full"
                      src={
                        user?.photoURL ||
                        "https://i.ibb.co.com/KcsLGPp9/empty-user.jpg"
                      }
                    />
                    <span>{user?.displayName || username}</span>
                  </span>

                  <span className="text-xs">{user.email}</span>
                </div>
              </li>

              <div className="divider my-1"></div>

              <li>
                <Link to="/myProducts">My Products</Link>
              </li>

              <li>
                <Link to="/myBids">My Bids</Link>
              </li>

              <div className="divider my-1"></div>

              <li>
                <button onClick={handleLogOut}>Logout</button>
              </li>
            </ul>
          </div>
        ) : (
          <Link to="/Login" className="btn btn-primary">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
