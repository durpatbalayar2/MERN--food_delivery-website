
import { useEffect } from "react";
import axios from "axios";

import { useDispatch, useSelector } from "react-redux";
import { setCity } from "../../redux/userSlice";

const useGetCity = () => {
  const dispatch = useDispatch();
  const {userData}=useSelector(state=>state.user)

  const apiKey = import.meta.env.VITE_GEOAPIKEY;

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const long = position.coords.longitude;

      const result = await axios.get(
        `https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${long}&format=json&apiKey=${apiKey}`,
      );
     

      dispatch(setCity(result?.data?.results[0].city));
    });
  }, [userData]);
};

export default useGetCity;
