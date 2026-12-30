
import { useEffect, useRef, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import MyProjects from "./MyProjects";
import Contact from "./Contact";
import MyExperience from "./MyExperience";
import { data } from './data';


function App() {



  return (
    <Router>

      <div>
        <nav>
          <Link to="/home" className="itm">Home</Link>
          <Link to="/experience" className="itm">Experience</Link>
          <Link to="/projects" className="itm">My projects</Link>
          <Link to="/contact" className="itm">Contact</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home projects={data} />} />
          <Route path="/home" element={<Home projects={data} />} />
          <Route path="/experience" element={<MyExperience />} />
          <Route path="/projects" element={<MyProjects projectsForView={data} />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
