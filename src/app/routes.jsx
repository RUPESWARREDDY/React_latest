import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "@pages/Home/Home";
import Prop from "@pages/Props/Prop";
// import Destructuring from "@pages/Destructuring/Destructuring";
import LatestHooks from "@pages/LatestHooks/LatestHooks";
export default function AppRoutes() {
  return (
    <BrowserRouter>
      <nav
  style={{
    display: "flex",
    gap: "20px"
  }}
>

        <Link to="/">Home</Link>
        <Link to="/prop">Prop</Link>
        <Link to="/destructuring">Destructuring</Link>
        <Link to="/Hooks">LatestHooks</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/prop" element={<Prop />} />
        {/* <Route path="/destructuring" element={<Destructuring />} /> */}
        <Route path="/Hooks" element={<LatestHooks />} />
      </Routes>
    </BrowserRouter>
  );
}
