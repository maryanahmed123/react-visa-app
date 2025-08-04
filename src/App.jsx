import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ApplicationForm from "./pages/ApplicationForm";
import CheckStatus from "./pages/CheckStatus";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          
          <Route path="/apply" element={<ApplicationForm />} />
          <Route path="/status" element={<CheckStatus />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
