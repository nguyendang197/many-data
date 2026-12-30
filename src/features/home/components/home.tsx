import { useEffect, useState } from "react";
import { getUSUniversities } from "../../../services/data-service";
import { Button, Flex, Spin, Table, Typography } from "antd";

const { Link, Text } = Typography;

const Home = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [random, setRandom] = useState<number>(0);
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
          <Link href={website} target="_blank">
            {website}
          </Link>
        );
      },
    },
  ];

  /**
   * Get many U.S. university data
   */
  const getManyData = async () => {
    try {
      const result = await getUSUniversities();
      setDataSource(
        result.data.map((element: any, index: number) => {
          element.key = index; // Set unique keys for Ant table's datasource
          return element;
        }),
      );
    } catch (err: any) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Reload data
   */
  const reloadData = () => {
    setLoading(true);
    setRandom(Math.random() * 10);
  };

  useEffect(() => {
    /**
     * With many thanks to: https://blog.stackademic.com/how-to-cancel-api-calls-like-an-expert-5195a6a3960d
     * Signal the abort controller whenever pages are changed so that API calls can be aborted
     */
    const abortController = new AbortController();

    getManyData();

    return () => {
      abortController.abort();
    };
  }, [random]);

  return (
    <div className="container">
      <Flex style={{ marginBottom: "10px", justifyContent: "flex-end" }}>
        <Button type="primary" onClick={reloadData}>
          Reload data
        </Button>
      </Flex>
      <Flex vertical>
        <Spin spinning={loading}>
          <Table dataSource={dataSource} columns={columns} />
        </Spin>
      </Flex>
    </div>
  );
};

export { Home };
