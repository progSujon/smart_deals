import React from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { use } from "react";
import { Navigate,Link } from "react-router-dom";
import Swal from 'sweetalert2'
import { useEffect,useState } from "react";

const Register = () => {
  const { signInWithGoogle, createUser, user, logOut } = use(AuthContext);
  const [redirect, setRedirect] = useState(false);



const handleRegister = (e) => {
  e.preventDefault();

  const name = e.target.name.value;
  const email = e.target.email.value;
  const password = e.target.password.value;

  createUser(email, password)
    .then((result) => {
      console.log("Account Created:", result.user);

      const newUser = {
        name,
        email,
        image: "https://i.ibb.co.com/KcsLGPp9/empty-user.jpg",
      };
      console.log(newUser);
      
      return fetch("http://localhost:3000/users", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(newUser),
      });
    })
    .then((res) => res.json())
    .then((data) => {
      console.log("User saved in database:", data);
      e.target.reset();
      Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Your work has been saved",
  showConfirmButton: false,
  timer: 1500
});

if (user) {
  return <Navigate to="/login" />;
}


    })

    .catch((error) => {

Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "This Email Already Use! Please Login",
  footer: ` <div className="text-center">Already have an account? <Link className="text-primary" to="/Login">Login</Link></div>`
});

      <Navigate to={"/Login"}/>
      console.log(error.code);
      console.log(error.message);
    });
};



  // signIn with google 
  const handleGoogleSignIn = () => {
    signInWithGoogle()
      .then((result) => {
        console.log(result.user);
        const newUser = {
          name: result.user.displayName,
          email: result.user.email,
          image: result.user.photoURL,
        };

        //create user in the database
        fetch("http://localhost:3000/users", {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(newUser),
        }).then(res => res.json())
        .then(data => {
            console.log('data after user save',data);
            
        })
      })
      .catch((error) => {
        console.log('sujon',error);
      });
  };

  const handleLogOut = () => {
    logOut()
      .then(() => {
        console.log("Logged out");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  if(user){
    return <Navigate to={"/"}/>
  }
  return (
    <div className="h-[80vh] flex items-center">
      <div className="card bg-base-100 mx-auto w-full max-w-sm shrink-0 shadow-2xl">
        <h1 className="text-5xl text-center font-bold">Register now!</h1>

        <div className="card-body">
          <form onSubmit={handleRegister} className="fieldset">

            <label className="label">Name</label>
            <input type="text" className="input" name="name" required placeholder="Name" />
            <label className="label">Email</label>
            <input type="email" className="input" name="email" required placeholder="Email" />
            <label className="label">Password</label>
            <input type="password" className="input" name="password" required placeholder="Password" />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">Register</button>
          </form>
          <div className="text-center">Already have an account? <Link className="text-primary" to="/Login">Login</Link></div>
          <div className='text-center px-2'>or</div>
          <button
            onClick={handleGoogleSignIn}
            className="btn bg-white text-black border-[#e5e5e5]"
          >
            <svg
              aria-label="Google logo"
              width="16"
              height="16"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
            >
              <g>
                <path d="m0 0H512V512H0" fill="#fff"></path>
                <path
                  fill="#34a853"
                  d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                ></path>
                <path
                  fill="#4285f4"
                  d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                ></path>
                <path
                  fill="#fbbc02"
                  d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                ></path>
                <path
                  fill="#ea4335"
                  d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                ></path>
              </g>
            </svg>
            SignIn with Google
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;

