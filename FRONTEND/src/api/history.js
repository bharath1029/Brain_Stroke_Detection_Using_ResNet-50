import axios from "axios";

export const getHistory = async () => {
  const res = await axios.get("http://127.0.0.1:8000/api/history/");
  return res.data;
};
