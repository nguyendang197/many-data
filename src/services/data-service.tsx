import axios from "axios";

const getUSUniversities = () => {
  return axios
    .get("https://universities.hipolabs.com/search?country=United+States")
    .then((result) => {
      console.log(result.data);
    })
    .catch((err: any) => {
      console.log(err);
    })
    .finally();
};

export { getUSUniversities };
