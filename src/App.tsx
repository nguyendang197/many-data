import "./App.scss";
import { BrowserRouter, NavLink, Route, Routes } from "react-router";
import { Home } from "./features/home/components/home";
import { About } from "./features/about/components/about";
import { Layout, Menu, Typography } from "antd";

const { Content, Header } = Layout;
const { Text } = Typography;

function App() {
  const menuItems: any[] = [
    {
      key: "1",
      label: <NavLink to="/">Home</NavLink>,
    },
    {
      key: "2",
      label: <NavLink to="/about">About</NavLink>,
    },
  ];

  return (
    <BrowserRouter>
      <Layout>
        <Header
          style={{
            display: "flex",
            alignItems: "center",
            gap: "40px",
            paddingLeft: "30px",
            paddingRight: "30px",
          }}
        >
          <Text style={{ color: "#fff", fontSize: "1.5em" }}>
            Many U.S. Universities
          </Text>
          <Menu theme="dark" mode="horizontal" items={menuItems} />
        </Header>
        <Content></Content>
      </Layout>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
