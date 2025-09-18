import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import NewPage from "./pages/NewPage";
import Position from "./pages/Position";
import AppliedPosition from "./pages/AppliedPosition";
import Plantilla from "./pages/Plantilla";
import Application from "./pages/Application";
import Layout from "./components/ui/Layout";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/newpage" element={<NewPage />} />
          <Route path="/position/:plantilla_type" element={<Position />} />
          <Route path="/applied-position" element={<AppliedPosition />} />
          <Route path="/plantilla/:plantilla_id" element={<Plantilla />} />
          <Route path="/application/:plantilla_id" element={<Application />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
