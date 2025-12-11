import axios from "axios";

const HOME_API = "http://localhost:8082/api/home";

export const getBanners = async () => {
  const res = await axios.get(`${HOME_API}/banners`);
  return res.data;
};

export const getRestaurantDetails = async () => {
  const res = await axios.get(`${HOME_API}/restaurant`);
  return res.data;
};
