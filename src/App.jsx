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

      <Routes>
        <Route path="/" element={<><Header /> <Home /></>} />
        <Route path="/home" element={<><Header /> <Home /></>} />
        <Route path="/project" element={<><Header /><Project /></>} />
        <Route path="/technologies" element={<><Header /><Tech /></>} />
        <Route path="/about" element={<><Header /><About /></>} />
      </Routes>
    </>
  );
}

export default App;
