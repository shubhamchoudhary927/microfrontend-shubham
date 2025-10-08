import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Homepage from 'mainpage/HomePage';
import Courses from 'Coursespage/Courses';

function App() {
  return (
    <Router>
      <div>
        <nav className="navbar">
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/courses">Courses</Link>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/" element={<Courses />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
