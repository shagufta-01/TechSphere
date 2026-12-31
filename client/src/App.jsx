import { BrowserRouter, Routes, Route } from "react-router-dom";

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
import "./App.css";
import NodeCourse from "./components/NodeCourse";
import MongoDBCourse from "./components/MongoDBCourse";
import PythonCourse from "./components/PythonCourse";
import Login from "./components/Login";
import AICourse from "./components/AICourse";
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

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/courses/web-development" element={<WebDevelopment />} />
        <Route path="/courses/react" element={<ReactCourse />} />
        <Route path="/courses/nodejs" element={<NodeCourse />} />
        <Route path="/courses/mongodb" element={<MongoDBCourse />} />
        <Route path="/courses/python" element={<PythonCourse />} />
        <Route path="/courses/ai" element={<AICourse />} />
        <Route path="/courses/ai" element={<AICourse />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
