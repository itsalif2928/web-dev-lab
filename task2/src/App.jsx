import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CategoryPage from "./pages/CategoryPage";
import MealsPage from "./pages/MealsPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<CategoryPage />} />
        <Route path="/category/:name" element={<MealsPage />} />
      </Routes>
    </Router>
  );
}

export default App;