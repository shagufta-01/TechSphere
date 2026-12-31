import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Courses from "./components/Courses";
import WhyChooseUs from "./components/WhyChooseUs";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Signup from "./components/Signup";
import Footer from "./components/Footer";

import WebDevelopment from "./components/WebDevelopment";
import ReactCourse from "./components/ReactCourse";
import NodeCourse from "./components/NodeCourse";
import MongoDBCourse from "./components/MongoDBCourse";
import PythonCourse from "./components/PythonCourse";
import AICourse from "./components/AICourse";

import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";

// Home Page
function Home() {
  return (
    <>
      <Hero />
      <Courses />
      <WhyChooseUs />
      <About />
      <Projects />
      <Contact />
    </>
  );
}

// Protected Website Layout
function MainLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />

            <Route
              path="/courses/web-development"
              element={<WebDevelopment />}
            />

            <Route path="/courses/react" element={<ReactCourse />} />

            <Route path="/courses/nodejs" element={<NodeCourse />} />

            <Route path="/courses/mongodb" element={<MongoDBCourse />} />

            <Route path="/courses/python" element={<PythonCourse />} />

            <Route path="/courses/ai" element={<AICourse />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
