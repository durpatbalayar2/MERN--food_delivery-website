import React, { useState } from "react";
import { FaLocationDot } from "react-icons/fa6";
import { IoIosSearch } from "react-icons/io";
import { FiShoppingCart } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { FaPlus } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";
import axios from "axios";
import { CiReceipt } from "react-icons/ci";

function Navbar() {
  const { userData, currentCity } = useSelector((state) => state.user);
  const { myShopData } = useSelector((state) => state.owner);
  const [showPopUp, setShowPopUp] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const dispatch = useDispatch();

  const handleLogOut = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/auth/signout`, {
        withCredentials: true,
      });

      dispatch(setUserData(null));
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="w-full h-20 flex items-center justify-between md:justify-center gap-10 px-5 fixed top-0  z-9999 bg-[#fff9f6] ">
      {showSearch && userData.role == "user" && (
        <div className="md:hidden w-[90%] py-4 bg-white shadow-xl rounded-3xl  flex items-center fixed top-20 left-[5%] gap-5">
          <div className="flex items-center w-[30%] overflow-hidden gap-2 px-2 border-r-2 border-gray-400">
            <FaLocationDot size={25} className="text-orange-500" />
            <div className="w-[80%] truncate text-gray-600">{currentCity}</div>
          </div>
          <div className="w-[70%] flex items-center gap-2.5">
            <IoIosSearch size={25} className="text-orange-500" />

            <input
              className=" w-full outline-none text-base  px-2.5 py-1 rounded-3xl"
              type="text"
              placeholder="Search delecious food..."
            />
          </div>
        </div>
      )}

      <h1 className="text-3xl font-bold mb-2 text-[#ff4d2d] ">Foody</h1>

      {userData.role == "user" && (
        <div className="md:w-[60%] lg:w-[40%] py-4 bg-white shadow-xl rounded-3xl hidden  md:flex items-center gap-5">
          <div className="flex items-center w-[30%] overflow-hidden gap-2 px-2 border-r-2 border-gray-400">
            <FaLocationDot size={25} className="text-orange-500" />
            <div className="w-[80%] truncate text-gray-600">{currentCity}</div>
          </div>

          <div className="w-[70%] flex items-center gap-2.5">
            <IoIosSearch size={25} className="text-orange-500" />

            <input
              className=" w-full outline-none text-base  px-2.5 py-1 rounded-3xl"
              type="text"
              placeholder="Search delecious food..."
            />
          </div>
        </div>
      )}

      <div className="flex items-center gap-5">
        {userData.role == "user" &&
          (showSearch ? (
            <RxCross2
              onClick={() => setShowSearch(false)}
              size={25}
              className="text-[#ff4d2d] md:hidden  "
            />
          ) : (
            <IoIosSearch
              onClick={() => setShowSearch(true)}
              size={25}
              className="text-[#ff4d2d] md:hidden  "
            />
          ))}

        {userData.role == "owner" ? (
          <>
            {myShopData && (
              <>
                <button className="hidden md:flex items-center gap-1 p-2 rounded-full bg-[#ff4d2d]/10 text-[#ff4d2d] cursor-pointer ">
                  <FaPlus size={20} />
                  <span>Add Food Item</span>
                </button>

                <button className="md:hidden flex items-center  p-2 rounded-full bg-[#ff4d2d]/10 text-[#ff4d2d] cursor-pointer ">
                  <FaPlus size={20} />
                </button>
              </>
            )}

            <div className=" relative hidden md:flex items-center gap-1 px-3 py-1 rounded-lg  bg-[#ff4d2d]/10 text-[#ff4d2d] cursor-pointer font-medium">
              <CiReceipt size={20} />
              <span>My Orders</span>
              <span className="absolute -right-2 -top-2 text-xs font-bold text-white bg-[#ff4d2d] rounded-full px-1.5 py-px">
                0
              </span>
            </div>

            <div className=" relative flex md:hidden items-center gap-1 px-3 py-1 rounded-lg  bg-[#ff4d2d]/10 text-[#ff4d2d] cursor-pointer font-medium">
              <CiReceipt size={20} />

              <span className="absolute -right-2 -top-2 text-xs font-bold text-white bg-[#ff4d2d] rounded-full px-1.5 py-px">
                0
              </span>
            </div>
          </>
        ) : (
          <>
            <div className="relative text-[#ff4d2d]  cursor-pointer">
              <FiShoppingCart size={25} />

              <span className="text-[16px] absolute -right-1.25 -top-3.75">
                0
              </span>
            </div>

            <button className="hidden md:block bg-[#ff4d2d]/10 rounded-lg px-3 py-1 text-[#ff4d2d] font-medium text-sm">
              My Orders
            </button>
          </>
        )}

        <div
          onClick={() => setShowPopUp((prev) => !prev)}
          className=" w-10 h-10 rounded-full flex items-center justify-center bg-[#ff4d2d] text-white text-xl shadow-xl font-semibold cursor-pointer  "
        >
          {userData?.fullName.slice(0, 1)}
        </div>

        {showPopUp && (
          <div className="fixed top-20 right-2.5 md:right-[10%] lg:right-[25%] w-45 bg-white shadow-2xl rounded-xl p-5 flex flex-col gap-2.5 z-9999">
            <div className="text-[17px] font-semibold truncate">
              {userData.fullName}
            </div>
            <div className="md:hidden text-[#ff4d2d] font-semibold cursor-pointer">
              My Orders
            </div>

            <div
              onClick={handleLogOut}
              className="text-[#ff4d2d] font-semibold cursor-pointer"
            >
              Log Out
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;
