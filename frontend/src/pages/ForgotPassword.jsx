import { useState } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import { FaRegEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../App";
import { ClipLoader } from "react-spinners";

function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [showNewPassword, setShowNewPassword] = useState("");
  const [showConfirmPassword, setShowConfirmPassword] = useState("");
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSendOtp = async () => {
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/send-otp`,
        { email },
        { withCredentials: true }
      );
      console.log(result);
      setStep(2);
      setErr("");
      setLoading(false);
    } catch (error) {
      setErr(error?.response?.data?.message);
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/verify-otp`,
        { email, otp },
        { withCredentials: true }
      );
      console.log(result);
      setStep(3);
      setErr("");
      setLoading(false);
    } catch (error) {
      setErr(error?.response?.data?.message);
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (newPassword != confirmPassword) {
      return null;
    }
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/reset-password`,
        { email, newPassword },
        { withCredentials: true }
      );
      console.log(result);
      navigate("/signin");
      setErr("");
      setLoading(false);
    } catch (error) {
      setErr(error?.response?.data?.message);
      setLoading(false);
    }
  };

  return (
    <div className="flex w-full items-center justify-center min-h-screen p-4 bg-(--bgClr)">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-8">
        <div className="flex items-center gap-1 mb-4">
          <IoIosArrowRoundBack
            onClick={() => navigate("/signin")}
            size={40}
            className="text-orange-500 font-medium cursor-pointer"
          />
          <h1 className="font-bold text-2xl text-orange-500 text-center">
            Forgot Password
          </h1>
        </div>

        {step == 1 && (
          <div className="mt-6">
            <label
              className=" text-gray-700 font-medium mb-1 block"
              htmlFor="email"
            >
              Email
            </label>

            <input
              className="text-base w-full py-2 px-3 outline-none border border-orange-400 rounded-lg"
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email "
              required
            />

            <button
              onClick={handleSendOtp}
              className="  font-semibold  mt-4  w-full bg-orange-500 hover:bg-orange-600 active:scale-90 text-white py-2 rounded-lg cursor-pointer  transition-all ease-linear duration-300"
              disabled={loading}
            >
              {loading ? <ClipLoader size={20} color="white" /> : "Send OTP"}
              
            </button>
            {err && <p className="text-red-500 text-center">*{err}</p>}
          </div>
        )}

        {step == 2 && (
          <div className="mt-6">
            <label
              className=" text-gray-700 font-medium mb-1 block"
              htmlFor="otp"
            >
              Enter OTP
            </label>

            <input
              className="text-base w-full py-2 px-3 outline-none border border-orange-400 rounded-lg"
              id="otp"
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder=" OTP "
              required
            />

            <button
              onClick={handleVerifyOtp}
              className="  font-semibold  mt-4  w-full bg-orange-500 hover:bg-orange-600 active:scale-90 text-white py-2 rounded-lg cursor-pointer  transition-all ease-linear duration-300"
              disabled={loading}
            >
              {loading ? <ClipLoader size={20} color="white" /> : "Verify"}
              
            </button>
            {err && <p className="text-red-500 text-center">*{err}</p>}
          </div>
        )}

        {step == 3 && (
          <div className="mt-6">
            <div>
              <label className=" font-semibold mt-3 " htmlFor="new-password">
                New Password
              </label>
              <div className="relative mt-1 ">
                <input
                  className="text-base w-full py-2 px-3 outline-none border border-orange-500 rounded-lg "
                  id="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  type={`${showNewPassword ? "text" : "password"}`}
                  placeholder="Enter a new password "
                  required
                />

                <button
                  onClick={() => setShowNewPassword((prev) => !prev)}
                  className=" text-xl text-gray-600 absolute right-3 top-2.5 cursor-pointer"
                >
                  {!showNewPassword ? <FaRegEye /> : <FaEyeSlash />}
                </button>
              </div>
            </div>

            <div className="mt-3">
              <label className=" font-semibold  " htmlFor="confirm-password">
                Confirm Password
              </label>
              <div className="relative mt-1 ">
                <input
                  className="text-base w-full  py-2 px-3  outline-none border border-orange-500 rounded-lg "
                  id="confirm-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  type={`${showConfirmPassword ? "text" : "password"}`}
                  placeholder="Confirm password "
                  required
                />

                <button
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className=" text-xl text-gray-600 absolute right-3 top-2.5 cursor-pointer"
                >
                  {!showConfirmPassword ? <FaRegEye /> : <FaEyeSlash />}
                </button>
              </div>
            </div>

            <button
              onClick={handleResetPassword}
              className="  font-semibold  mt-4  w-full bg-orange-500 hover:bg-orange-600 active:scale-90 text-white py-2 rounded-lg cursor-pointer  transition-all ease-linear duration-300"
              disabled={loading}
            >
              {loading ? (
                <ClipLoader size={20} color="white" />
              ) : (
                "Reset Password"
              )}
              
            </button>
            {err && <p className="text-red-500 text-center">*{err}</p>}
          </div>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
