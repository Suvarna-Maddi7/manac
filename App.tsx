import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import CoursesPage from "./CoursesPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/courses" element={<CoursesPage />} />
    </Routes>
  );
}
