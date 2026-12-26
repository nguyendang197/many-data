import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { getUSUniversities } from "../../../services/data-service";
import Title from "antd/es/typography/Title";
import { Table } from "antd";

const Home = () => {
  const location = useLocation();
  const [dataSource, setDataSource] = useState<any>([]);
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "State",
      dataIndex: "state-province",
      key: "state",
    },
    {
      title: "Website",
      dataIndex: "web_pages",
      key: "website",
      render: (website: string) => {
        return (
          <a href={website} target="_blank">
            {website}
          </a>
        );
      },
    },
  ];

  const getManyData = async () => {
    try {
      const result = await getUSUniversities();
      setDataSource(result.data);
    } catch (err: any) {
      console.log(err);
    }
  };

  useEffect(() => {
    getManyData();
  }, []);

  // With many thanks to: https://blog.stackademic.com/how-to-cancel-api-calls-like-an-expert-5195a6a3960d
  // Signal the abort controller whenever pages are changed so that API calls can be aborted
  useEffect(() => {
    const abortController = new AbortController();

    return () => {
      abortController.abort();
      console.log("aborted");
    };
  }, [location]);

  return (
    <>
      <Title level={4}>Many-Data</Title>
      <Table dataSource={dataSource} columns={columns} />
    </>
  );
};

export { Home };
