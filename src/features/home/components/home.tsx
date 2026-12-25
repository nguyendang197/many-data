import { useEffect, useState } from "react";
import { getUSUniversities } from "../../../services/data-service";
import Title from "antd/es/typography/Title";
import { Table } from "antd";

const Home = () => {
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
        return <a href={website} target="_blank">
          {website}
        </a>;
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

  return (
    <>
      <Title level={4}>Many-Data</Title>
      <Table dataSource={dataSource} columns={columns} />
    </>
  );
};

export { Home };
