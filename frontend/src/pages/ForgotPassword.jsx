import { useState } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import { FaRegEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [step, setStep] = useState(3);
  const [showNewPassword, setShowNewPassword] = useState("");
  const [showConfirmPassword, setShowConfirmPassword] = useState("");
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
   const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");

  const navigate = useNavigate();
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
            />

            <button className="  font-semibold  mt-4  w-full bg-orange-500 hover:bg-orange-600 active:scale-90 text-white py-2 rounded-lg cursor-pointer  transition-all ease-linear duration-300">
              Send OTP
            </button>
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
            />

            <button className="  font-semibold  mt-4  w-full bg-orange-500 hover:bg-orange-600 active:scale-90 text-white py-2 rounded-lg cursor-pointer  transition-all ease-linear duration-300">
              Verify
            </button>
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
                />

                <button
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className=" text-xl text-gray-600 absolute right-3 top-2.5 cursor-pointer"
                >
                  {!showConfirmPassword ? <FaRegEye /> : <FaEyeSlash />}
                </button>
              </div>
            </div>

            <button className="  font-semibold  mt-4  w-full bg-orange-500 hover:bg-orange-600 active:scale-90 text-white py-2 rounded-lg cursor-pointer  transition-all ease-linear duration-300">
              Reset Password
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
