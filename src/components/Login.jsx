// import { useState } from "react";
// const Login = () => {
 

//   const handleLogin=async ()=>{
//     try{
//       const res=await axois.post ("",{
//         email,
//         password
//       },{
//         withCredentials : true
            
//       });
// console.log(res.data)}

//       catch(err){
//     console.log(err.message)
//       }
//     }
//   }

//    const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   // const handleLogin = (e) => {
//   //   e.preventDefault();
//   //   if (!email || !password) {
//   //     return;
//   //   }
//   //   console.log( { email, password });
//   //   setEmail("");
//   //   setPassword("");
//   // };
//   return (
//     <div className="flex items-center justify-center min-h-screen bg-base-200">
//       <div className="card bg-base-100 w-96 shadow-sm">
//         <form className="card-body flex flex-col items-center" onSubmit={handleLogin}>
//           <h2 className="card-title">Login</h2>


//           <fieldset className="fieldset w-full">
//             <legend className="fieldset-legend">Email</legend>
//             <input
//               type="email"
//               className="input w-full"
//               placeholder="Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//           </fieldset>

//           <fieldset className="fieldset w-full mt-4">
//             <legend className="fieldset-legend">Password</legend>
//             <input
//               type="password"
//               className="input w-full"
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//             />
//           </fieldset>

//           <button type="submit" className="btn btn-primary mt-6 w-full">
//             Login
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;
import { useState } from "react";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null); // Add state for user data
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Add login status

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3000/auth/login",
        { email, password },
        {
          withCredentials: true
        }
      );
      console.log(res.data);
      
      // Set user data and login status
      setUser(res.data.user);
      setIsLoggedIn(true);
      
      // Clear form
      setEmail("");
      setPassword("");
    } catch (err) {
      console.error(err.message);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  // If user is logged in, show user details
  if (isLoggedIn && user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-base-200">
        <div className="card bg-base-100 w-96 shadow-lg">
          <div className="card-body">
            <h2 className="card-title text-center">Welcome!</h2>
            
            <div className="space-y-3">
              <div className="flex flex-col">
                <span className="text-sm text-gray-500">Full Name:</span>
                <span className="font-medium">{user.firstName} {user.lastName}</span>
              </div>
              
              <div className="flex flex-col">
                <span className="text-sm text-gray-500">Email:</span>
                <span className="font-medium">{user.email}</span>
              </div>
              
              <div className="flex flex-col">
                <span className="text-sm text-gray-500">Gender:</span>
                <span className="font-medium">{user.gender}</span>
              </div>
              
              <div className="flex flex-col">
                <span className="text-sm text-gray-500">User ID:</span>
                <span className="font-medium text-xs">{user._id}</span>
              </div>
            </div>
            
            <button 
              onClick={handleLogout}
              className="btn btn-outline mt-6 w-full"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    );
  }

  // If not logged in, show login form
  return (
    <div className="flex items-center justify-center min-h-screen bg-base-200">
      <div className="card bg-base-100 w-96 shadow-sm">
        <form className="card-body flex flex-col items-center" onSubmit={handleLogin}>
          <h2 className="card-title">Login</h2>

          <fieldset className="fieldset w-full">
            <legend className="fieldset-legend">Email</legend>
            <input
              type="email"
              className="input w-full"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </fieldset>

          <fieldset className="fieldset w-full mt-4">
            <legend className="fieldset-legend">Password</legend>
            <input
              type="password"
              className="input w-full"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </fieldset>
          
          <button type="submit" className="btn btn-primary mt-6 w-full">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;