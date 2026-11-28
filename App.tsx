import React, { Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './views/Home';

const About = lazy(() => import('./views/WorkExperience'));
const Projects = lazy(() => import('./views/Projects'));
const Skills = lazy(() => import('./views/aboutMe'));
const Resources = lazy(() => import('./views/Certification'));
const Contact = lazy(() => import('./views/Contact'));

function App() {
  return (
    <Router>
      <Layout>
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center text-xs font-mono text-[#64748B]">
              Loading...
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}

export default App;
