import axios from "axios";

const getUSUniversities = () => {
  return axios.get(
    "https://universities.hipolabs.com/search?country=United+States",
  );
};

export { getUSUniversities };
