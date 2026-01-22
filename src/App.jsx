import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./Header";
import Home from "./Home";
import About from "./About";
import Tech from "./Tech";
import Project from "./Project";
import "./App.css";

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/project" element={<Project />} />
        <Route path="/technologies" element={<Tech />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}

export default App;
