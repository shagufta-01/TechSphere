import { useState } from "react";
import { Link } from "react-router-dom";
import "./NodeCourse.css";

const lessons = [
  "Introduction to Node.js",
  "Why Node.js? Features and Uses",
  "Node.js Architecture and V8 Engine",
  "Synchronous vs Asynchronous JavaScript",
  "Event Loop and Non-Blocking I/O",
  "Node.js Core Modules",
  "File System Module",
  "npm and package.json",
  "Creating an HTTP Server",
  "Introduction to Express.js",
  "Routing and Middleware",
  "REST API and CRUD Operations",
  "MongoDB and Mongoose",
  "Authentication, Security and Deployment",
];

function NodeCourse() {
  const [completed, setCompleted] = useState([]);

  const toggleComplete = (id) => {
    setCompleted((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  };

  const progress = Math.round((completed.length / lessons.length) * 100);

  return (
    <div className="node-course">
      <header className="node-header">
        <Link to="/#courses" className="node-back">
          ← Back to Courses
        </Link>

        <span className="node-label">BACKEND DEVELOPMENT</span>

        <h1>Master Node.js</h1>

        <p>
          Learn how to build powerful backend applications, create REST APIs,
          connect databases and develop real-world server-side applications
          using JavaScript.
        </p>

        <div className="node-meta">
          <span>Beginner to Advanced</span>
          <span>14 Modules</span>
          <span>Practical Projects</span>
        </div>
      </header>

      <div className="node-layout">
        <aside className="node-sidebar">
          <h3>Course Contents</h3>

          <div className="node-progress-info">
            <span>Your Progress</span>
            <strong>{progress}%</strong>
          </div>

          <div className="node-progress-track">
            <div
              className="node-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <nav>
            {lessons.map((lesson, index) => (
              <a href={`#node-${index + 1}`} key={index}>
                <span>{completed.includes(index + 1) ? "✓" : index + 1}</span>
                {lesson}
              </a>
            ))}
          </nav>
        </aside>

        <main className="node-notes">
          {/* LESSON 1 */}
          <section className="node-lesson" id="node-1">
            <span className="node-number">MODULE 01</span>
            <h2>Introduction to Node.js</h2>

            <p>
              Node.js is an open-source, cross-platform JavaScript runtime
              environment. It allows developers to run JavaScript outside the
              browser, especially on servers.
            </p>

            <p>
              Earlier, JavaScript was mainly used in browsers to make websites
              interactive. With Node.js, developers can also use JavaScript to
              build backend applications, APIs, command-line tools and real-time
              applications.
            </p>

            <img
              className="node-image"
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200"
              alt="Computer server infrastructure"
            />

            <h3>What does runtime environment mean?</h3>

            <p>
              A runtime environment provides the tools and facilities needed to
              execute a program. Node.js provides JavaScript with access to
              server-side features such as file handling, networking and
              operating system information.
            </p>

            <h3>Frontend vs Backend</h3>

            <div className="node-comparison">
              <div>
                <h4>Frontend</h4>
                <p>What users see and interact with.</p>
                <strong>React, HTML, CSS</strong>
              </div>
              <div>
                <h4>Backend</h4>
                <p>Handles data, business logic and servers.</p>
                <strong>Node.js, Express</strong>
              </div>
            </div>

            <div className="node-info">
              <strong>Remember:</strong> Node.js is not a programming language
              or a JavaScript framework. It is a JavaScript runtime environment.
            </div>

            <h3>Where is Node.js used?</h3>
            <ul>
              <li>Backend development and REST APIs</li>
              <li>Real-time chat applications</li>
              <li>E-commerce applications</li>
              <li>Streaming applications</li>
              <li>Command-line tools and automation</li>
            </ul>

            <button onClick={() => toggleComplete(1)}>
              {completed.includes(1) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* LESSON 2 */}
          <section className="node-lesson" id="node-2">
            <span className="node-number">MODULE 02</span>
            <h2>Why Node.js? Features and Uses</h2>

            <h3>1. JavaScript Everywhere</h3>
            <p>
              Developers can use JavaScript on both frontend and backend. This
              makes it easier to share knowledge, tools and some code across the
              application.
            </p>

            <h3>2. Asynchronous and Non-Blocking I/O</h3>
            <p>
              Node.js can start an I/O operation, such as reading a file or
              querying a database, without blocking the JavaScript thread while
              waiting for the result.
            </p>

            <h3>3. Event-Driven Architecture</h3>
            <p>
              Node.js uses events and callbacks to coordinate asynchronous
              operations.
            </p>

            <h3>4. npm Ecosystem</h3>
            <p>
              npm provides access to a huge collection of reusable packages that
              help developers build applications faster.
            </p>

            <h3>5. Scalable Network Applications</h3>
            <p>
              Node.js is useful for applications that handle many concurrent
              connections, especially I/O-heavy workloads.
            </p>

            <div className="node-info">
              Node.js is not automatically faster for every task. CPU-heavy work
              can block its main JavaScript thread unless it is moved to workers
              or other processes.
            </div>

            <button onClick={() => toggleComplete(2)}>
              {completed.includes(2) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* LESSON 3 */}
          <section className="node-lesson" id="node-3">
            <span className="node-number">MODULE 03</span>
            <h2>Node.js Architecture and V8 Engine</h2>

            <h3>What is the V8 Engine?</h3>
            <p>
              V8 is Google's open-source JavaScript engine. It is used in Chrome
              and also powers JavaScript execution in Node.js.
            </p>

            <p>
              V8 compiles and executes JavaScript. Node.js adds server-side
              capabilities and APIs around the engine.
            </p>

            <h3>Node.js architecture overview</h3>

            <div className="node-diagram">
              <div className="node-diagram-box">Your JavaScript Code</div>
              <div className="node-arrow">↓</div>
              <div className="node-diagram-box">Node.js Runtime</div>
              <div className="node-arrow">↓</div>
              <div className="node-diagram-row">
                <div className="node-diagram-box">V8 Engine</div>
                <div className="node-diagram-box">Node APIs</div>
              </div>
              <div className="node-arrow">↓</div>
              <div className="node-diagram-box">Operating System and I/O</div>
            </div>

            <h3>What is libuv?</h3>
            <p>
              libuv is a library used by Node.js to provide asynchronous I/O
              operations, an event loop and a thread pool for certain
              operations.
            </p>

            <div className="node-info">
              V8 executes JavaScript. libuv helps coordinate asynchronous
              operations. Node.js combines these capabilities into a server-side
              runtime.
            </div>

            <button onClick={() => toggleComplete(3)}>
              {completed.includes(3) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* LESSON 4 */}
          <section className="node-lesson" id="node-4">
            <span className="node-number">MODULE 04</span>
            <h2>Synchronous vs Asynchronous JavaScript</h2>

            <h3>Synchronous programming</h3>
            <p>
              Synchronous code runs step by step. The next operation waits until
              the current operation finishes.
            </p>

            <pre>
              <code>{`console.log("First");

console.log("Second");

console.log("Third");

// Output:
// First
// Second
// Third`}</code>
            </pre>

            <h3>Asynchronous programming</h3>
            <p>
              Asynchronous operations allow JavaScript to continue doing other
              work while waiting for certain operations to complete.
            </p>

            <pre>
              <code>{`console.log("First");

setTimeout(() => {
  console.log("Second");
}, 2000);

console.log("Third");

// Output:
// First
// Third
// Second`}</code>
            </pre>

            <h3>Promises</h3>
            <p>
              A Promise represents the eventual success or failure of an
              asynchronous operation.
            </p>

            <pre>
              <code>{`const getData = new Promise((resolve, reject) => {
  resolve("Data received successfully");
});

getData.then((result) => {
  console.log(result);
});`}</code>
            </pre>

            <h3>Async and Await</h3>
            <p>
              async and await provide a cleaner way to write Promise-based
              asynchronous code.
            </p>

            <pre>
              <code>{`async function getUser() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users/1"
  );

  const data = await response.json();

  console.log(data);
}

getUser();`}</code>
            </pre>

            <button onClick={() => toggleComplete(4)}>
              {completed.includes(4) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* LESSON 5 */}
          <section className="node-lesson" id="node-5">
            <span className="node-number">MODULE 05</span>
            <h2>Event Loop and Non-Blocking I/O</h2>

            <p>
              The event loop helps Node.js coordinate asynchronous operations
              and execute their callbacks when they are ready.
            </p>

            <h3>Simple event loop diagram</h3>

            <div className="node-diagram">
              <div className="node-diagram-box">JavaScript Call Stack</div>
              <div className="node-arrow">↓</div>
              <div className="node-diagram-box">Node.js APIs / libuv</div>
              <div className="node-arrow">↓</div>
              <div className="node-diagram-row">
                <div className="node-diagram-box">Timers</div>
                <div className="node-diagram-box">I/O Callbacks</div>
                <div className="node-diagram-box">Other Queues</div>
              </div>
              <div className="node-arrow">↓</div>
              <div className="node-diagram-box node-green">
                Event Loop Coordinates Execution
              </div>
            </div>

            <h3>What is non-blocking I/O?</h3>
            <p>
              I/O means Input/Output. Examples include reading files, receiving
              network requests and communicating with databases.
            </p>

            <p>
              Non-blocking I/O allows Node.js to continue processing other work
              while an I/O operation is waiting.
            </p>

            <div className="node-info">
              The event loop does not mean JavaScript executes multiple pieces
              of code simultaneously on one thread. It coordinates when
              callbacks and tasks are executed.
            </div>

            <button onClick={() => toggleComplete(5)}>
              {completed.includes(5) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* LESSON 6 */}
          <section className="node-lesson" id="node-6">
            <span className="node-number">MODULE 06</span>
            <h2>Node.js Core Modules</h2>

            <p>
              Core modules are built-in modules provided by Node.js. We can use
              them without installing additional npm packages.
            </p>

            <h3>Important core modules</h3>

            <div className="node-table-wrap">
              <table className="node-table">
                <thead>
                  <tr>
                    <th>Module</th>
                    <th>Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>fs</td>
                    <td>File operations</td>
                  </tr>
                  <tr>
                    <td>path</td>
                    <td>Working with file paths</td>
                  </tr>
                  <tr>
                    <td>os</td>
                    <td>Operating system information</td>
                  </tr>
                  <tr>
                    <td>http</td>
                    <td>Creating HTTP servers</td>
                  </tr>
                  <tr>
                    <td>events</td>
                    <td>Event handling</td>
                  </tr>
                  <tr>
                    <td>crypto</td>
                    <td>Cryptographic operations</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3>Example: OS module</h3>
            <pre>
              <code>{`const os = require("node:os");

console.log(os.platform());
console.log(os.arch());
console.log(os.totalmem());
console.log(os.freemem());`}</code>
            </pre>

            <h3>Example: Path module</h3>
            <pre>
              <code>{`const path = require("node:path");

const filePath = "/users/student/index.js";

console.log(path.basename(filePath));
console.log(path.extname(filePath));
console.log(path.dirname(filePath));`}</code>
            </pre>

            <button onClick={() => toggleComplete(6)}>
              {completed.includes(6) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* LESSON 7 */}
          <section className="node-lesson" id="node-7">
            <span className="node-number">MODULE 07</span>
            <h2>File System Module (fs)</h2>

            <p>
              The File System module allows Node.js applications to create,
              read, update, rename and delete files.
            </p>

            <h3>1. Write a file</h3>
            <pre>
              <code>{`const fs = require("node:fs");

fs.writeFileSync(
  "message.txt",
  "Hello Node.js Students!"
);`}</code>
            </pre>

            <h3>2. Read a file</h3>
            <pre>
              <code>{`const fs = require("node:fs");

const data = fs.readFileSync(
  "message.txt",
  "utf8"
);

console.log(data);`}</code>
            </pre>

            <h3>3. Append data</h3>
            <pre>
              <code>{`const fs = require("node:fs");

fs.appendFileSync(
  "message.txt",
  "\\nLearning Node.js"
);`}</code>
            </pre>

            <h3>4. Delete a file</h3>
            <pre>
              <code>{`const fs = require("node:fs");

fs.unlinkSync("message.txt");`}</code>
            </pre>

            <div className="node-info">
              Synchronous file operations block the JavaScript thread while they
              run. In server applications, asynchronous fs methods are often
              preferred.
            </div>

            <button onClick={() => toggleComplete(7)}>
              {completed.includes(7) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* LESSON 8 */}
          <section className="node-lesson" id="node-8">
            <span className="node-number">MODULE 08</span>
            <h2>npm and package.json</h2>

            <p>
              npm is the standard package manager commonly used with Node.js. It
              helps developers install, manage and share JavaScript packages.
            </p>

            <h3>What is a package?</h3>
            <p>
              A package is reusable code that developers can install and use in
              their applications.
            </p>

            <h3>Important npm commands</h3>

            <pre>
              <code>{`npm init -y
npm install express
npm install nodemon --save-dev
npm uninstall express
npm list
npm run dev`}</code>
            </pre>

            <h3>What is package.json?</h3>
            <p>
              package.json stores project information, scripts and dependency
              declarations.
            </p>

            <pre>
              <code>{`{
  "name": "my-node-project",
  "version": "1.0.0",
  "scripts": {
    "start": "node server.js",
    "dev": "node --watch server.js"
  },
  "dependencies": {
    "express": "^5.0.0"
  }
}`}</code>
            </pre>

            <h3>Dependencies vs DevDependencies</h3>
            <p>
              Dependencies are packages needed by the application.
              DevDependencies are mainly used during development, testing and
              building.
            </p>

            <button onClick={() => toggleComplete(8)}>
              {completed.includes(8) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* LESSON 9 */}
          <section className="node-lesson" id="node-9">
            <span className="node-number">MODULE 09</span>
            <h2>Creating an HTTP Server</h2>

            <p>
              HTTP stands for Hypertext Transfer Protocol. It is a protocol used
              for communication between clients and servers.
            </p>

            <h3>How a client-server request works</h3>

            <div className="node-diagram">
              <div className="node-diagram-box">Browser / Client</div>
              <div className="node-arrow">↓ HTTP Request</div>
              <div className="node-diagram-box">Node.js Server</div>
              <div className="node-arrow">↓ Processing</div>
              <div className="node-diagram-box">Server Response</div>
              <div className="node-arrow">↓ HTTP Response</div>
              <div className="node-diagram-box node-green">
                Browser Displays Result
              </div>
            </div>

            <h3>Create a server using the HTTP module</h3>

            <pre>
              <code>{`const http = require("node:http");

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain"
  });

  res.end("Hello from Node.js Server!");
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});`}</code>
            </pre>

            <h3>Run the server</h3>
            <pre>
              <code>node server.js</code>
            </pre>

            <p>
              Open <strong>http://localhost:3000</strong> in your browser to see
              the response.
            </p>

            <h3>What is localhost?</h3>
            <p>
              Localhost refers to the computer on which the application is
              running. The IP address commonly associated with localhost is
              127.0.0.1.
            </p>

            <button onClick={() => toggleComplete(9)}>
              {completed.includes(9) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* LESSON 10 */}
          <section className="node-lesson" id="node-10">
            <span className="node-number">MODULE 10</span>
            <h2>Introduction to Express.js</h2>

            <p>
              Express.js is a web framework for Node.js. It makes creating
              servers, routes and middleware easier.
            </p>

            <h3>Install Express</h3>
            <pre>
              <code>npm install express</code>
            </pre>

            <h3>Create an Express server</h3>
            <pre>
              <code>{`const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to my API!");
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});`}</code>
            </pre>

            <h3>Node HTTP vs Express</h3>
            <div className="node-comparison">
              <div>
                <h4>Node HTTP</h4>
                <p>Built-in module for low-level HTTP server handling.</p>
              </div>
              <div>
                <h4>Express</h4>
                <p>Framework that simplifies routing and middleware.</p>
              </div>
            </div>

            <button onClick={() => toggleComplete(10)}>
              {completed.includes(10) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* LESSON 11 */}
          <section className="node-lesson" id="node-11">
            <span className="node-number">MODULE 11</span>
            <h2>Routing and Middleware</h2>

            <h3>What is routing?</h3>
            <p>
              Routing determines how a server responds to a particular URL path
              and HTTP method.
            </p>

            <pre>
              <code>{`app.get("/users", (req, res) => {
  res.send("Get all users");
});

app.post("/users", (req, res) => {
  res.send("Create a user");
});

app.get("/about", (req, res) => {
  res.send("About page");
});`}</code>
            </pre>

            <h3>What is middleware?</h3>
            <p>
              Middleware is a function that can access the request object,
              response object and next function. It can perform tasks before a
              request reaches the route handler.
            </p>

            <h3>Middleware flow diagram</h3>

            <div className="node-diagram">
              <div className="node-diagram-box">Incoming Request</div>
              <div className="node-arrow">↓</div>
              <div className="node-diagram-box">Middleware Function</div>
              <div className="node-arrow">↓ next()</div>
              <div className="node-diagram-box">Route Handler</div>
              <div className="node-arrow">↓</div>
              <div className="node-diagram-box node-green">Response</div>
            </div>

            <h3>Example middleware</h3>
            <pre>
              <code>{`app.use((req, res, next) => {
  console.log(req.method, req.url);

  next();
});`}</code>
            </pre>

            <h3>Built-in JSON middleware</h3>
            <pre>
              <code>{`app.use(express.json());`}</code>
            </pre>

            <div className="node-info">
              If middleware does not send a response or call next(), the request
              may remain pending.
            </div>

            <button onClick={() => toggleComplete(11)}>
              {completed.includes(11) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* LESSON 12 */}
          <section className="node-lesson" id="node-12">
            <span className="node-number">MODULE 12</span>
            <h2>REST API and CRUD Operations</h2>

            <p>
              REST is an architectural style used to design network APIs. A
              REST-style API commonly exposes resources through URLs and uses
              HTTP methods to perform operations.
            </p>

            <h3>What is CRUD?</h3>

            <div className="node-table-wrap">
              <table className="node-table">
                <thead>
                  <tr>
                    <th>Operation</th>
                    <th>HTTP Method</th>
                    <th>Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Create</td>
                    <td>POST</td>
                    <td>/users</td>
                  </tr>
                  <tr>
                    <td>Read</td>
                    <td>GET</td>
                    <td>/users</td>
                  </tr>
                  <tr>
                    <td>Update</td>
                    <td>PUT / PATCH</td>
                    <td>/users/1</td>
                  </tr>
                  <tr>
                    <td>Delete</td>
                    <td>DELETE</td>
                    <td>/users/1</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3>Example API routes</h3>

            <pre>
              <code>{`app.use(express.json());

let users = [
  { id: 1, name: "Ali" },
  { id: 2, name: "Sara" }
];

// READ
app.get("/users", (req, res) => {
  res.json(users);
});

// CREATE
app.post("/users", (req, res) => {
  const newUser = {
    id: Date.now(),
    name: req.body.name
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

// UPDATE
app.patch("/users/:id", (req, res) => {
  const user = users.find(
    (item) => item.id === Number(req.params.id)
  );

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  user.name = req.body.name;
  res.json(user);
});

// DELETE
app.delete("/users/:id", (req, res) => {
  users = users.filter(
    (item) => item.id !== Number(req.params.id)
  );

  res.json({ message: "User deleted" });
});`}</code>
            </pre>

            <div className="node-info">
              This example uses an in-memory array for learning. Data will reset
              when the server restarts. A database is needed for persistent
              storage.
            </div>

            <button onClick={() => toggleComplete(12)}>
              {completed.includes(12) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* LESSON 13 */}
          <section className="node-lesson" id="node-13">
            <span className="node-number">MODULE 13</span>
            <h2>MongoDB and Mongoose</h2>

            <h3>What is MongoDB?</h3>
            <p>
              MongoDB is a NoSQL document database. It stores information in
              flexible, JSON-like documents.
            </p>

            <h3>What is Mongoose?</h3>
            <p>
              Mongoose is an Object Data Modeling (ODM) library that helps
              Node.js applications interact with MongoDB.
            </p>

            <h3>Install Mongoose</h3>
            <pre>
              <code>npm install mongoose</code>
            </pre>

            <h3>Connect MongoDB</h3>
            <pre>
              <code>{`const mongoose = require("mongoose");

mongoose.connect(process.env.DATABASE_URL)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((error) => {
    console.error("Database error:", error);
  });`}</code>
            </pre>

            <h3>Create a model</h3>
            <pre>
              <code>{`const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  age: Number
});

const Student = mongoose.model(
  "Student",
  studentSchema
);

module.exports = Student;`}</code>
            </pre>

            <h3>Save a student</h3>
            <pre>
              <code>{`const student = new Student({
  name: "Sara",
  email: "sara@example.com",
  age: 22
});

await student.save();`}</code>
            </pre>

            <div className="node-diagram">
              <div className="node-diagram-box">React Frontend</div>
              <div className="node-arrow">↓ API Request</div>
              <div className="node-diagram-box">Node.js + Express</div>
              <div className="node-arrow">↓ Mongoose</div>
              <div className="node-diagram-box node-green">
                MongoDB Database
              </div>
            </div>

            <button onClick={() => toggleComplete(13)}>
              {completed.includes(13) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* LESSON 14 */}
          <section className="node-lesson" id="node-14">
            <span className="node-number">MODULE 14</span>
            <h2>Authentication, Security and Deployment</h2>

            <h3>What is authentication?</h3>
            <p>
              Authentication checks the identity of a user. For example, a login
              system verifies a user's credentials before granting access.
            </p>

            <h3>What is bcrypt?</h3>
            <p>
              bcrypt is a password-hashing library. It helps securely store
              password hashes instead of storing plain-text passwords.
            </p>

            <pre>
              <code>{`const bcrypt = require("bcrypt");

const hashedPassword = await bcrypt.hash(
  "myPassword123",
  10
);

const isMatch = await bcrypt.compare(
  "myPassword123",
  hashedPassword
);`}</code>
            </pre>

            <h3>What is JWT?</h3>
            <p>
              JSON Web Token (JWT) is a compact token format often used to
              represent claims between systems. It is commonly used in
              authentication systems.
            </p>

            <pre>
              <code>{`const jwt = require("jsonwebtoken");

const token = jwt.sign(
  { userId: "123" },
  process.env.JWT_SECRET,
  { expiresIn: "1h" }
);

const decoded = jwt.verify(
  token,
  process.env.JWT_SECRET
);`}</code>
            </pre>

            <h3>Important security practices</h3>
            <ul>
              <li>Never store plain-text passwords.</li>
              <li>Keep secrets in environment variables.</li>
              <li>Validate and sanitize user input.</li>
              <li>Use HTTPS in production.</li>
              <li>Configure CORS carefully.</li>
              <li>Use secure cookie settings when using cookies.</li>
              <li>Never expose database credentials in frontend code.</li>
            </ul>

            <h3>Deployment</h3>
            <p>
              After building and testing the backend locally, you can push your
              code to GitHub and deploy it using a hosting platform such as
              Render.
            </p>

            <div className="node-info">
              JWT signing secrets and database connection strings must remain
              private. Never commit your .env file to a public GitHub
              repository.
            </div>

            <button onClick={() => toggleComplete(14)}>
              {completed.includes(14) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* FINAL PROJECT */}
          <section className="node-lesson">
            <span className="node-number">FINAL PROJECT</span>
            <h2>Build a Student Management REST API</h2>

            <p>
              Now combine everything you have learned and create a backend
              application for managing student records.
            </p>

            <h3>Project requirements</h3>
            <ul>
              <li>Create a Node.js and Express server.</li>
              <li>Connect the application to MongoDB.</li>
              <li>Create a Student model using Mongoose.</li>
              <li>Build GET, POST, PATCH and DELETE APIs.</li>
              <li>Add input validation.</li>
              <li>Create user registration and login.</li>
              <li>Hash passwords with bcrypt.</li>
              <li>Protect routes using JWT authentication.</li>
              <li>Test APIs using Postman.</li>
              <li>Deploy the backend application.</li>
            </ul>

            <div className="node-info">
              <strong>Final goal:</strong> Build a working backend that a React
              frontend can use to manage student records.
            </div>
          </section>

          {/* INTERVIEW QUESTIONS */}
          <section className="node-lesson">
            <span className="node-number">INTERVIEW PREPARATION</span>
            <h2>Node.js Interview Questions</h2>

            <div className="node-question">
              <h4>1. What is Node.js?</h4>
              <p>
                Node.js is an open-source JavaScript runtime environment that
                allows JavaScript to run outside the browser.
              </p>
            </div>

            <div className="node-question">
              <h4>2. Is Node.js single-threaded?</h4>
              <p>
                JavaScript execution in a typical Node.js application runs on a
                main thread, while Node.js and libuv use additional mechanisms,
                including a thread pool, for certain operations.
              </p>
            </div>

            <div className="node-question">
              <h4>3. What is npm?</h4>
              <p>
                npm is a package manager used to install and manage JavaScript
                packages.
              </p>
            </div>

            <div className="node-question">
              <h4>4. What is Express.js?</h4>
              <p>
                Express.js is a web framework for Node.js used to create routes,
                middleware and APIs.
              </p>
            </div>

            <div className="node-question">
              <h4>5. What is middleware?</h4>
              <p>
                Middleware is a function that runs during the request-response
                cycle and can process requests before they reach a route
                handler.
              </p>
            </div>

            <div className="node-question">
              <h4>6. What is the Event Loop?</h4>
              <p>
                The event loop coordinates asynchronous callbacks and tasks in
                Node.js.
              </p>
            </div>

            <div className="node-question">
              <h4>7. What is the difference between PUT and PATCH?</h4>
              <p>
                PUT generally replaces a resource representation, while PATCH
                applies partial modifications.
              </p>
            </div>
          </section>

          <section className="node-finish">
            <h2>Congratulations!</h2>
            <p>
              You have completed the Node.js learning roadmap. Keep practising,
              build APIs and move towards becoming a full-stack developer.
            </p>
            <h3>
              {completed.length} / {lessons.length} Modules Completed
            </h3>
            <Link to="/#courses">Explore More Courses →</Link>
          </section>
        </main>
      </div>
    </div>
  );
}

export default NodeCourse;
