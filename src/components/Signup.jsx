import React, { useState } from "react";
import axios from "axios";

function Signup() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState(""); 
  const [success, setSuccess] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3000/auth/signup",
        {
          firstName,
          lastName,
          email,
          password,
          gender,
        },
        {
          withCredentials: true,
        }
      );
      console.log(res.data);
      setSuccess(true);

      // Clear form
      setFirstName("");
      setLastName("");
      setEmail("");
      setPassword("");
      setGender("male");
    } catch (err) {
      console.error(err.message);
    }
  };

  if (success) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-base-200">
        <div className="card bg-base-100 w-96 shadow-md">
          <div className="card-body items-center text-center">
            <h2 className="card-title">Sign-up Successful!</h2>
            <p>You can now login with your credentials.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-base-200">
      <div className="card bg-base-100 w-96 shadow-md">
        <form className="card-body" onSubmit={handleSignup}>
          <h2 className="card-title">Signup</h2>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">First Name</legend>
            <input
              type="text"
              className="input w-full"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
          </fieldset>

          <fieldset className="fieldset mt-3">
            <legend className="fieldset-legend">Last Name</legend>
            <input
              type="text"
              className="input w-full"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </fieldset>

          <fieldset className="fieldset mt-3">
            <legend className="fieldset-legend">Email</legend>
            <input
              type="email"
              className="input w-full"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </fieldset>

          <fieldset className="fieldset mt-3">
            <legend className="fieldset-legend">Password</legend>
            <input
              type="password"
              className="input w-full"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </fieldset>

          <fieldset className="fieldset mt-3">
            <legend className="fieldset-legend">Gender</legend>
            <select
              className="select w-full"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              required
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </fieldset>

          <button
            type="submit"
            className="btn btn-primary mt-6 w-full"
          >
            Sign up
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
