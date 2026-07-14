// import React, { useContext } from 'react';
// import { Link, NavLink } from 'react-router-dom';
// import { AuthContext } from '../../contexts/AuthContext';

// const Navbar = () => {

//   const { user, logOut } = useContext(AuthContext);
  
// console.log('print user - ',user);
// console.log('print user photourl - ',user?.photoURL);
//   const handleLogOut = () => {
//     logOut()
//       .then(() => {
//         console.log('User Logged Out');
//       })
//       .catch(error => {
//         console.log(error);
//       });
//   };

//   const links = (
//     <>
//       <li>
//         <NavLink to="/">Home</NavLink>
//       </li>

//       <li>
//         <NavLink to="/AllProducts">All Products</NavLink>
//       </li>

//       {user && (
//         <>
//           <li>
//             <NavLink to="/myProducts">My Products</NavLink>
//           </li>

//           <li>
//             <NavLink to="/myBids">My Bids</NavLink>
//           </li>
//         </>
//       )}
//     </>
//   );

//   return (
//     <div>
//       <div className="navbar bg-base-100 shadow-sm">

//         <div className="navbar-start">
//           <div className="dropdown">
//             <div
//               tabIndex={0}
//               role="button"
//               className="btn btn-ghost lg:hidden"
//             >
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-5 w-5"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M4 6h16M4 12h8m-8 6h16"
//                 />
//               </svg>
//             </div>

//             <ul
//               tabIndex={0}
//               className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
//             >
//               {links}
//             </ul>
//           </div>

//           <Link to="/" className="btn btn-ghost text-xl">
//             Smart<span className="text-primary">Deals</span>
//           </Link>
//         </div>

//         <div className="navbar-center hidden lg:flex">
//           <ul className="menu menu-horizontal px-1">
//             {links}
//           </ul>
//         </div>

//         <div className="navbar-end">
//           {user ? (

//             // <button
//             //   onClick={handleLogOut}
//             //   className="btn btn-primary"
//             // >
//             //   Sign Out

//             // </button>
//                   <img
//         src={user?.photoURL}
//         alt="Profile"
//         className="w-10 h-10 rounded-full border"
//       />
//           ) : (
//             <Link to="/register" className="btn">
//               Login
//             </Link>
//           )}
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Navbar;

import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";

const Navbar = () => {
  const { user, signInWithGoogle,logOut } = useContext(AuthContext);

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
        </>
      )}
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm">

      {/* Navbar Start */}
      <div className="navbar-start">

        <div className="dropdown">

          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost lg:hidden"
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

        <ul className="menu menu-horizontal px-1 text-[16px]">
          {links}
        </ul>

      </div>

      {/* Navbar End */}

      <div className="navbar-end">

        {user ? (
          <div className="dropdown dropdown-end">

            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">

                <img
                  src={user?.photoURL}
                  alt={user?.displayName}
                />

              </div>
            </div>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-60"
            >

              <li className="pointer-events-none">
                <div className="flex flex-col">
                  <span className="font-bold">
                    {user.displayName}
                  </span>

                  <span className="text-xs">
                    {user.email}
                  </span>
                </div>
              </li>

              <div className="divider my-1"></div>

              <li>
                <Link to="/myProducts">
                  My Products
                </Link>
              </li>

              <li>
                <Link to="/myBids">
                  My Bids
                </Link>
              </li>

              <div className="divider my-1"></div>

              <li>
                <button onClick={handleLogOut}>
                  Logout
                </button>
              </li>

            </ul>

          </div>
        ) : (
          <Link
            to="/register"
            className="btn btn-primary"
          >
            Login
          </Link>
        )}

      </div>
    </div>
  );
};

export default Navbar;