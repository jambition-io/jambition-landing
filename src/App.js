import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import JambitionLanding from "./JambitionLanding";
import About from "./About";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<JambitionLanding />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;
