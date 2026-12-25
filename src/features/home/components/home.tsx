import { useEffect } from "react";
import { getUSUniversities } from "../../../services/data-service";

const Home = () => {
  const getManyData = async() => {
    const result = await getUSUniversities();

    console.log(result);
  }

  useEffect(() => {
    getManyData();
  }, []);

  return <>
    <h2>Many-Data</h2>
  </>;
};

export { Home };
