import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./ReactCourse.css";

const lessons = [
  { id: 1, title: "Introduction to React", time: "15 min" },
  { id: 2, title: "Why React? Features & Benefits", time: "20 min" },
  { id: 3, title: "How React Works", time: "25 min" },
  { id: 4, title: "Setting Up React Project", time: "20 min" },
  { id: 5, title: "JSX Fundamentals", time: "25 min" },
  { id: 6, title: "Components in React", time: "30 min" },
  { id: 7, title: "Props in React", time: "25 min" },
  { id: 8, title: "State and useState Hook", time: "35 min" },
  { id: 9, title: "Event Handling", time: "25 min" },
  { id: 10, title: "Conditional Rendering", time: "20 min" },
  { id: 11, title: "Rendering Lists & Keys", time: "25 min" },
  { id: 12, title: "useEffect Hook", time: "35 min" },
  { id: 13, title: "React Router", time: "30 min" },
  { id: 14, title: "API Integration", time: "40 min" },
  { id: 15, title: "Mini Project", time: "60 min" },
];

function ReactCourse() {
  const [completed, setCompleted] = useState([]);

  const toggleComplete = (id) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const progress = Math.round((completed.length / lessons.length) * 100);

  return (
    <div className="react-course">
      <header className="react-course-header">
        <Link to="/#courses" className="back-link">
          ← Back to Courses
        </Link>

        <span className="course-label">FRONTEND DEVELOPMENT</span>

        <h1>Master React.js</h1>

        <p>
          Learn how to build modern, interactive and reusable user interfaces
          using React, one concept at a time.
        </p>

        <div className="course-meta">
          <span>Beginner to Advanced</span>
          <span>15 Lessons</span>
          <span>Practical Learning</span>
        </div>
      </header>

      <div className="react-course-layout">
        <aside className="react-sidebar">
          <h3>Course Contents</h3>

          <div className="progress-info">
            <span>Your Progress</span>
            <strong>{progress}%</strong>
          </div>

          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>

          <nav>
            {lessons.map((lesson) => (
              <a href={`#lesson-${lesson.id}`} key={lesson.id}>
                <span>{completed.includes(lesson.id) ? "✓" : lesson.id}</span>
                {lesson.title}
              </a>
            ))}
          </nav>
        </aside>

        <main className="react-notes">
          <section className="react-lesson" id="lesson-1">
            <span className="lesson-number">LESSON 01</span>
            <h2>Introduction to React.js</h2>

            <p>
              React is a JavaScript library used to build user interfaces,
              especially for web applications. It helps developers create
              websites using small, reusable building blocks called components.
            </p>

            <p>
              Imagine building a website like Instagram. Instead of writing the
              entire page in one large file, we can divide it into smaller
              components: Navbar, Profile, Post, Like Button and Comment Box.
            </p>

            <img
              className="react-image"
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200"
              alt="Developer working on a computer"
            />

            <div className="info-box">
              <strong>Remember:</strong> React is a JavaScript library, not a
              programming language. It is mainly responsible for building the
              user interface.
            </div>

            <h3>Where is React used?</h3>
            <ul>
              <li>Social media applications</li>
              <li>E-commerce websites</li>
              <li>Admin dashboards</li>
              <li>Learning management systems</li>
              <li>Single Page Applications (SPA)</li>
            </ul>

            <h3>Popular websites using React</h3>
            <p>
              React is used across many products and platforms. Its ecosystem
              makes it useful for building interactive and component-based
              interfaces.
            </p>

            <button onClick={() => toggleComplete(1)}>
              {completed.includes(1) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          <section className="react-lesson" id="lesson-2">
            <span className="lesson-number">LESSON 02</span>
            <h2>Why React? Features and Benefits</h2>

            <h3>1. Component-Based Architecture</h3>
            <p>
              Components are independent and reusable parts of a user interface.
              For example, one Navbar component can be reused on multiple pages.
            </p>

            <h3>2. Virtual DOM</h3>
            <p>
              React uses a lightweight representation of the UI called the
              Virtual DOM. When state changes, React calculates what needs to
              change in the UI and updates the relevant parts of the actual DOM.
            </p>

            <h3>3. Reusability</h3>
            <p>
              Write a component once and use it in multiple places. This reduces
              repeated code and makes maintenance easier.
            </p>

            <h3>4. Declarative UI</h3>
            <p>
              You describe what the interface should look like for the current
              data. React handles updating the UI.
            </p>

            <div className="info-box">
              React is popular because it encourages reusable components,
              predictable UI updates and a large developer ecosystem.
            </div>

            <button onClick={() => toggleComplete(2)}>
              {completed.includes(2) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          <section className="react-lesson" id="lesson-3">
            <span className="lesson-number">LESSON 03</span>
            <h2>How React Works</h2>

            <p>
              When a user interacts with a React application, an event may
              update the component's state. React then renders the updated UI.
            </p>

            <h3>React rendering flow</h3>

            <div className="flow-diagram">
              <div className="flow-box">User Interaction</div>
              <div className="flow-arrow">↓</div>
              <div className="flow-box">State / Props Change</div>
              <div className="flow-arrow">↓</div>
              <div className="flow-box">React Renders UI</div>
              <div className="flow-arrow">↓</div>
              <div className="flow-box">DOM Updates if Needed</div>
              <div className="flow-arrow">↓</div>
              <div className="flow-box flow-success">Updated Web Page</div>
            </div>

            <h3>What is DOM?</h3>
            <p>
              DOM stands for Document Object Model. It represents the structure
              of an HTML document as a tree of objects. JavaScript can use the
              DOM to read and change a page.
            </p>

            <h3>What is Virtual DOM?</h3>
            <p>
              The Virtual DOM is React's in-memory representation of the UI.
              React compares the new render with the previous one and commits
              the necessary changes.
            </p>

            <div className="info-box">
              Important: React does not always update the entire page. It can
              update only the DOM parts that need to change.
            </div>

            <button onClick={() => toggleComplete(3)}>
              {completed.includes(3) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          <section className="react-lesson" id="lesson-4">
            <span className="lesson-number">LESSON 04</span>
            <h2>Setting Up a React Project</h2>

            <p>
              Before working with React, we need Node.js and npm. We will use
              Vite to create our React project.
            </p>

            <h3>Step 1: Create a React project</h3>
            <pre>
              <code>
                npm create vite@latest my-react-app -- --template react
              </code>
            </pre>

            <h3>Step 2: Enter the project folder</h3>
            <pre>
              <code>cd my-react-app</code>
            </pre>

            <h3>Step 3: Install dependencies</h3>
            <pre>
              <code>npm install</code>
            </pre>

            <h3>Step 4: Start the development server</h3>
            <pre>
              <code>npm run dev</code>
            </pre>

            <h3>Basic project structure</h3>
            <pre>
              <code>{`my-react-app/
│
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│
├── index.html
├── package.json
└── vite.config.js`}</code>
            </pre>

            <button onClick={() => toggleComplete(4)}>
              {completed.includes(4) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          <section className="react-lesson" id="lesson-5">
            <span className="lesson-number">LESSON 05</span>
            <h2>JSX Fundamentals</h2>

            <p>
              JSX stands for JavaScript XML. It is a syntax extension that
              allows us to write HTML-like markup inside JavaScript.
            </p>

            <h3>Without JSX</h3>
            <pre>
              <code>{`const heading = React.createElement(
  "h1",
  null,
  "Hello Students"
);`}</code>
            </pre>

            <h3>With JSX</h3>
            <pre>
              <code>{`const heading = <h1>Hello Students</h1>;`}</code>
            </pre>

            <h3>JSX example</h3>
            <pre>
              <code>{`function App() {
  const name = "Shagufta";

  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>Welcome to React learning.</p>
    </div>
  );
}

export default App;`}</code>
            </pre>

            <h3>Important JSX rules</h3>
            <ul>
              <li>Return one parent element.</li>
              <li>Use className instead of class.</li>
              <li>Close every HTML element.</li>
              <li>Use curly braces to write JavaScript expressions.</li>
              <li>Component names should start with a capital letter.</li>
            </ul>

            <button onClick={() => toggleComplete(5)}>
              {completed.includes(5) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          <section className="react-lesson" id="lesson-6">
            <span className="lesson-number">LESSON 06</span>
            <h2>Components in React</h2>

            <p>
              A component is a reusable piece of UI. In modern React, components
              are commonly written as JavaScript functions that return JSX.
            </p>

            <h3>Example: Create a Navbar component</h3>
            <pre>
              <code>{`function Navbar() {
  return (
    <nav>
      <h2>My Website</h2>
    </nav>
  );
}

export default Navbar;`}</code>
            </pre>

            <h3>Use the component inside App.jsx</h3>
            <pre>
              <code>{`import Navbar from "./Navbar";

function App() {
  return (
    <div>
      <Navbar />
      <h1>Welcome to my website</h1>
    </div>
  );
}

export default App;`}</code>
            </pre>

            <h3>Component hierarchy diagram</h3>

            <div className="tree-diagram">
              <div className="tree-node tree-root">App</div>
              <div className="tree-branches">
                <div className="tree-node">Navbar</div>
                <div className="tree-node">Hero</div>
                <div className="tree-node">Courses</div>
                <div className="tree-node">Footer</div>
              </div>
            </div>

            <button onClick={() => toggleComplete(6)}>
              {completed.includes(6) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          <section className="react-lesson" id="lesson-7">
            <span className="lesson-number">LESSON 07</span>
            <h2>Props in React</h2>

            <p>
              Props means properties. Props allow a parent component to pass
              data to a child component. Props are read-only inside the
              receiving component.
            </p>

            <h3>Example</h3>
            <pre>
              <code>{`function Student(props) {
  return <h2>Hello {props.name}</h2>;
}

function App() {
  return (
    <div>
      <Student name="Ali" />
      <Student name="Sara" />
      <Student name="Ahmed" />
    </div>
  );
}`}</code>
            </pre>

            <h3>Props flow diagram</h3>
            <div className="flow-diagram">
              <div className="flow-box">Parent Component</div>
              <div className="flow-arrow">↓ Props</div>
              <div className="flow-box flow-success">Child Component</div>
            </div>

            <div className="info-box">
              Props are used to pass data from parent to child. They should not
              be directly modified by the child.
            </div>

            <button onClick={() => toggleComplete(7)}>
              {completed.includes(7) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          <section className="react-lesson" id="lesson-8">
            <span className="lesson-number">LESSON 08</span>
            <h2>State and useState Hook</h2>

            <p>
              State is data managed by a component. When state changes, React
              schedules a re-render so the UI can reflect the latest value.
            </p>

            <h3>What is useState?</h3>
            <p>
              useState is a React Hook that lets a function component add and
              update state.
            </p>

            <pre>
              <code>{`import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}`}</code>
            </pre>

            <h3>Try it yourself: Live Counter</h3>
            <CounterDemo />

            <div className="info-box">
              useState returns two things: the current state value and a setter
              function to update it.
            </div>

            <button onClick={() => toggleComplete(8)}>
              {completed.includes(8) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          <section className="react-lesson" id="lesson-9">
            <span className="lesson-number">LESSON 09</span>
            <h2>Event Handling</h2>

            <p>
              Events are actions performed by users, such as clicking a button,
              typing in an input or submitting a form. React lets us handle
              these using event handler functions.
            </p>

            <pre>
              <code>{`function App() {
  function handleClick() {
    alert("Button clicked!");
  }

  return (
    <button onClick={handleClick}>
      Click Me
    </button>
  );
}`}</code>
            </pre>

            <h3>Common React events</h3>
            <ul>
              <li>onClick – when an element is clicked.</li>
              <li>onChange – when an input value changes.</li>
              <li>onSubmit – when a form is submitted.</li>
              <li>onMouseEnter – when the pointer enters an element.</li>
            </ul>

            <button onClick={() => toggleComplete(9)}>
              {completed.includes(9) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          <section className="react-lesson" id="lesson-10">
            <span className="lesson-number">LESSON 10</span>
            <h2>Conditional Rendering</h2>

            <p>
              Conditional rendering means displaying different UI depending on a
              condition.
            </p>

            <pre>
              <code>{`function App() {
  const isLoggedIn = true;

  return (
    <div>
      {isLoggedIn
        ? <h2>Welcome Back!</h2>
        : <h2>Please Login</h2>
      }
    </div>
  );
}`}</code>
            </pre>

            <p>React supports JavaScript conditions like:</p>
            <ul>
              <li>if / else</li>
              <li>Ternary operator</li>
              <li>Logical AND (&&)</li>
            </ul>

            <button onClick={() => toggleComplete(10)}>
              {completed.includes(10) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          <section className="react-lesson" id="lesson-11">
            <span className="lesson-number">LESSON 11</span>
            <h2>Rendering Lists and Keys</h2>

            <p>
              In React, we can use JavaScript map() to display a list of items
              dynamically.
            </p>

            <pre>
              <code>{`const students = ["Ali", "Sara", "Ahmed"];

function App() {
  return (
    <ul>
      {students.map((student) => (
        <li key={student}>{student}</li>
      ))}
    </ul>
  );
}`}</code>
            </pre>

            <h3>Why do we need keys?</h3>
            <p>
              Keys help React identify list items between renders. Use a stable
              and unique ID for each item whenever possible.
            </p>

            <button onClick={() => toggleComplete(11)}>
              {completed.includes(11) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          <section className="react-lesson" id="lesson-12">
            <span className="lesson-number">LESSON 12</span>
            <h2>useEffect Hook</h2>

            <p>
              useEffect lets a component synchronize with external systems, such
              as APIs, browser events or timers.
            </p>

            <pre>
              <code>{`import { useEffect, useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`Count: \${count}\`;
  }, [count]);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}`}</code>
            </pre>

            <h3>Dependency array explained</h3>
            <ul>
              <li>No dependency array: effect runs after every commit.</li>
              <li>[]: effect runs after the initial mount.</li>
              <li>[count]: effect re-runs when count changes.</li>
            </ul>

            <div className="info-box">
              Effects are not needed for every calculation or state update. Use
              them when you need to synchronize with something outside React.
            </div>

            <button onClick={() => toggleComplete(12)}>
              {completed.includes(12) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          <section className="react-lesson" id="lesson-13">
            <span className="lesson-number">LESSON 13</span>
            <h2>React Router</h2>

            <p>
              React Router helps us create navigation between different pages in
              a React application without requiring a full browser page reload
              for every route.
            </p>

            <h3>Install React Router</h3>
            <pre>
              <code>npm install react-router-dom</code>
            </pre>

            <h3>Basic example</h3>
            <pre>
              <code>{`import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}`}</code>
            </pre>

            <button onClick={() => toggleComplete(13)}>
              {completed.includes(13) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          <section className="react-lesson" id="lesson-14">
            <span className="lesson-number">LESSON 14</span>
            <h2>API Integration in React</h2>

            <p>
              An API allows our frontend application to communicate with a
              backend server and retrieve or send data.
            </p>

            <h3>How API integration works</h3>

            <div className="flow-diagram">
              <div className="flow-box">React Frontend</div>
              <div className="flow-arrow">↓ HTTP Request</div>
              <div className="flow-box">Backend API</div>
              <div className="flow-arrow">↓</div>
              <div className="flow-box">Database</div>
              <div className="flow-arrow">↑ JSON Response</div>
              <div className="flow-box flow-success">React Displays Data</div>
            </div>

            <h3>Fetch API example</h3>
            <pre>
              <code>{`import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function getUsers() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.error(error);
      }
    }

    getUsers();
  }, []);

  return (
    <div>
      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}`}</code>
            </pre>

            <button onClick={() => toggleComplete(14)}>
              {completed.includes(14) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          <section className="react-lesson" id="lesson-15">
            <span className="lesson-number">LESSON 15</span>
            <h2>Mini Project: Student Dashboard</h2>

            <p>
              Now it's time to apply what you have learned. Build a student
              dashboard using React.
            </p>

            <h3>Project requirements</h3>
            <ul>
              <li>Create a Navbar component.</li>
              <li>Display student details using props.</li>
              <li>Use useState for a task counter.</li>
              <li>Display student records using map().</li>
              <li>Add a form to enter new students.</li>
              <li>Use conditional rendering for empty data.</li>
              <li>Style the dashboard using CSS.</li>
            </ul>

            <div className="info-box">
              <strong>Your goal:</strong> Build a complete, responsive student
              dashboard and upload it to GitHub.
            </div>

            <button onClick={() => toggleComplete(15)}>
              {completed.includes(15) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          <section className="react-lesson">
            <h2>React Interview Questions</h2>

            <div className="question-card">
              <h4>1. What is React?</h4>
              <p>
                React is a JavaScript library used to build component-based user
                interfaces.
              </p>
            </div>

            <div className="question-card">
              <h4>2. What is JSX?</h4>
              <p>
                JSX is a JavaScript syntax extension that lets developers write
                HTML-like markup in JavaScript.
              </p>
            </div>

            <div className="question-card">
              <h4>3. What are Props?</h4>
              <p>
                Props are read-only inputs passed from a parent component to a
                child component.
              </p>
            </div>

            <div className="question-card">
              <h4>4. What is State?</h4>
              <p>
                State is component-managed data that can change over time and
                trigger UI updates.
              </p>
            </div>

            <div className="question-card">
              <h4>5. What are React Hooks?</h4>
              <p>
                Hooks are functions that let function components use React
                features such as state and effects.
              </p>
            </div>
          </section>

          <section className="react-finish">
            <h2>Congratulations!</h2>
            <p>
              You have reached the end of the React fundamentals course. Keep
              practising and start building real projects.
            </p>
            <h3>
              {completed.length} / {lessons.length} Lessons Completed
            </h3>
            <Link to="/#courses">Explore More Courses →</Link>
          </section>
        </main>
      </div>
    </div>
  );
}

function CounterDemo() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-demo">
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default ReactCourse;
