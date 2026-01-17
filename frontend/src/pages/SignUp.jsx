import React, { useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../App";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../../firebase";
import { ClipLoader } from "react-spinners";
import { useDispatch } from "react-redux";
import { setUserData } from "../../redux/userSlice";

function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");

  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const formHandler = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/signup`,
        {
          fullName,
          email,
          password,
          mobile,
          role,
        },
        {
          withCredentials: true,
        },
      );
      dispatch(setUserData(result.data));
      setFullName("");
      setEmail("");
      setMobile("");
      setPassword("");
      setRole("");
      setErr("");
      setLoading(false);
    } catch (error) {
      setErr(error?.response?.data?.message);
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    if (!role) return setErr("Please Select the role");
    if (!mobile) return setErr("Please Enter the mobile number");

    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);

    try {
      const { data } = await axios.post(
        `${serverUrl}/api/auth/google-auth`,
        {
          fullName: result.user.displayName,
          email: result.user.email,
          role,
          mobile,
        },
        { withCredentials: true },
      );
      dispatch(setUserData(data));
    } catch (error) {
      setErr(error?.response?.data?.message);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-(--bgClr) ">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-8 border-2 border-(--border) ">
        <h1 className="text-3xl font-bold mb-2 text-(--prim) uppercase">
          Foody
        </h1>

        <p className="text-base text-(--gray)">
          Create your account to get started with delicious food deliveries
        </p>

        <form
          onSubmit={(e) => formHandler(e)}
          className=" mb-4 mt-1 flex gap-1 flex-col"
        >
          <label className=" font-semibold" htmlFor="name">
            Full Name
          </label>
          <input
            className="text-base py-1 px-1 outline-none border-2 border-orange-400 rounded-lg"
            id="name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your full name "
          />

          <label className=" font-semibold mt-3" htmlFor="email">
            Email
          </label>

          <input
            className="text-base py-1 px-1 outline-none border-2 border-orange-400 rounded-lg"
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email "
            required
          />

          <label className=" font-semibold mt-3" htmlFor="mobile">
            Mobile
          </label>

          <input
            className="text-base py-1 px-1 outline-none border-2 border-orange-500 rounded-lg"
            id="mobile"
            type="tel"
            maxLength="10"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="Enter your mobile number "
            required
          />

          <label className=" font-semibold mt-3 " htmlFor="password">
            Password
          </label>
          <div className="relative ">
            <input
              className="text-base w-full py-1 px-1 outline-none border-2 border-orange-500 rounded-lg "
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type={`${showPassword ? "text" : "password"}`}
              placeholder="Enter your password "
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className=" text-xl text-gray-600 absolute right-3 top-2.5 cursor-pointer"
            >
              {!showPassword ? <FaRegEye /> : <FaEyeSlash />}
            </button>
          </div>

          <label className=" font-semibold mt-3" htmlFor="role">
            Role
          </label>
          <div className="flex gap-2">
            {["user", "owner", "deliveryBoy"].map((r, idx) => (
              <button
                type="button"
                key={idx}
                className="flex-1 border rounded-lg  px-3 py-2 text-center font-medium transition-colors cursor-pointer"
                onClick={() => setRole(r)}
                style={
                  role == r
                    ? { backgroundColor: "red", color: "white" }
                    : { border: `2px solid var(--prim)`, color: `var(--black)` }
                }
              >
                {r}
              </button>
            ))}
          </div>

          <button
            className="  font-semibold  mt-3 bg-orange-500 hover:bg-orange-600 active:scale-90 text-white py-2 rounded-lg cursor-pointer  transition-all ease-linear duration-300"
            type="submit"
            disabled={loading}
          >
            {loading ? <ClipLoader size={20} color="white" /> : "SignUp"}
          </button>
        </form>
        {err && <p className="text-red-500 text-center">*{err}</p>}

        <button
          onClick={handleGoogleAuth}
          className="w-full mt-4 flex items-center justify-center gap-2 border border-gray-400 rounded-lg p-2 hover:bg-gray-200 font-semibold transition-all ease-linear duration-150 cursor-pointer "
        >
          <FcGoogle size={23} />
          <span>Sign up with Google</span>
        </button>

        <p className=" text-center mt-4">
          Already have an account ?{" "}
          <span
            onClick={() => navigate("/signin")}
            className="text-(--prim) font-semibold cursor-pointer"
          >
            Sign In
          </span>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
