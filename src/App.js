import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Sidebar from "./components/sidebar.jsx";
import BarChart from "./charts/BarChart";
import LineChart from "./charts/LineChart";
import PieChart from "./charts/PieChart";
import Profile from "./components/Profile";
import DynamicLineChart from "./charts/line1Chart.jsx";
import "./App.css";
import LineChart1 from "./charts/line2Chart.jsx";

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <div className="layout">
          <Sidebar />
          <main className="content">
            <Routes>
              <Route path="/bar" element={<BarChart />} />
              <Route path="/line" element={<LineChart />} />
              <Route path="/line1" element={<DynamicLineChart />} />
              <Route path="/line2" element={<LineChart1 />} />
              <Route path="/pie" element={<PieChart />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
