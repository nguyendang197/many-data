import "./App.scss";
import { BrowserRouter, NavLink, Route, Routes } from "react-router";
import { Home } from "./features/home/components/home";
import { About } from "./features/about/components/about";
import { Menu } from "antd";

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
      <Menu mode="horizontal" items={menuItems} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
