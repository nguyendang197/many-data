import { Typography } from "antd";

const { Link, Paragraph, Title } = Typography;

const About = () => {
  return (
    <div className="container --about">
      <Title level={4}>About</Title>
      <Paragraph>
        This application introduces rendering a large amount of data and methods
        to avoid performance issues such as AbortController and useEffect return
        function.
      </Paragraph>
      <Paragraph>
        It serves as a modular supportive application and technical demonstration to help with knowledge
        revision and practical integration.
      </Paragraph>
      <Paragraph>
        The full source code can be accessed at: <Link href="https://github.com/nguyendang197/many-data" target="_blank">GitHub</Link>
      </Paragraph>
    </div>
  );
};

export { About };
