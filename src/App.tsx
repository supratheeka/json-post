import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { PostDetail } from './pages/PostDetail';
import { ThemeToggle } from './components/ThemeToggle';
import { useTheme } from './context/ThemeContext.js';
import './App.css';

function App() {
  const { isDark } = useTheme();
  const navClass = isDark ? 'navbar-dark bg-dark' : 'navbar-light bg-light';

  return (
    <Router>
      <nav className={`navbar navbar-expand-lg ${navClass}`}>
        <div className="container d-flex justify-content-between align-items-center">
          <a className="navbar-brand fw-bold" href="/">
            📱 Social Media
          </a>
          <ThemeToggle />
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post/:id" element={<PostDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
