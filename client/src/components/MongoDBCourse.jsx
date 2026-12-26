import { useState } from "react";
import { Link } from "react-router-dom";
import "./MongoDBCourse.css";

const lessons = [
  "Introduction to MongoDB",
  "SQL vs NoSQL",
  "Database, Collections and Documents",
  "JSON, BSON and ObjectId",
  "Installation and MongoDB Compass",
  "CRUD Operations",
  "Query Operators",
  "Sorting, Limiting and Projection",
  "Update Operators",
  "Indexes and Performance",
  "Aggregation Pipeline",
  "Relationships and Data Modeling",
  "MongoDB Atlas",
  "Mongoose with Node.js",
  "Validation, Security and Project",
];

function MongoDBCourse() {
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
    <div className="mongo-course">
      <header className="mongo-header">
        <Link to="/#courses" className="mongo-back">
          ← Back to Courses
        </Link>

        <span className="mongo-label">DATABASE DEVELOPMENT</span>

        <h1>Master MongoDB</h1>

        <p>
          Learn how to store, manage, search and manipulate data using MongoDB.
          Build a strong database foundation and connect your database with
          Node.js applications.
        </p>

        <div className="mongo-meta">
          <span>Beginner to Advanced</span>
          <span>15 Modules</span>
          <span>Practical Learning</span>
        </div>
      </header>

      <div className="mongo-layout">
        <aside className="mongo-sidebar">
          <h3>Course Contents</h3>

          <div className="mongo-progress-info">
            <span>Your Progress</span>
            <strong>{progress}%</strong>
          </div>

          <div className="mongo-progress-track">
            <div
              className="mongo-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <nav>
            {lessons.map((lesson, index) => (
              <a href={`#mongo-${index + 1}`} key={index}>
                <span>{completed.includes(index + 1) ? "✓" : index + 1}</span>
                {lesson}
              </a>
            ))}
          </nav>
        </aside>

        <main className="mongo-notes">
          {/* MODULE 1 */}
          <section className="mongo-lesson" id="mongo-1">
            <span className="mongo-number">MODULE 01</span>
            <h2>Introduction to MongoDB</h2>

            <p>
              MongoDB is an open-source, document-oriented NoSQL database. It
              stores data in flexible, JSON-like documents instead of
              traditional rows and columns.
            </p>

            <p>
              A database is an organized collection of data. For example, an
              e-commerce application may store information about users,
              products, orders and payments.
            </p>

            <img
              className="mongo-image"
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200"
              alt="Database server infrastructure"
            />

            <h3>Why do we need a database?</h3>

            <p>
              Imagine you build a student management website. You need to store
              student names, emails, ages and marks. If you store everything
              only in JavaScript variables, that data will disappear when the
              application stops.
            </p>

            <p>
              A database stores information persistently so that applications
              can retrieve and update it later.
            </p>

            <h3>Where is MongoDB used?</h3>

            <ul>
              <li>E-commerce applications</li>
              <li>Social media platforms</li>
              <li>Content management systems</li>
              <li>Learning management systems</li>
              <li>Real-time applications</li>
              <li>Analytics and data-driven applications</li>
            </ul>

            <div className="mongo-info">
              <strong>Remember:</strong> MongoDB is a database, not a
              programming language or backend framework. It stores and manages
              application data.
            </div>

            <button onClick={() => toggleComplete(1)}>
              {completed.includes(1) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* MODULE 2 */}
          <section className="mongo-lesson" id="mongo-2">
            <span className="mongo-number">MODULE 02</span>
            <h2>SQL vs NoSQL</h2>

            <p>
              Databases are commonly classified into relational databases and
              non-relational databases.
            </p>

            <h3>What is SQL?</h3>

            <p>
              SQL databases store data in tables consisting of rows and columns.
              They generally use a predefined schema and support relationships
              between tables.
            </p>

            <h3>What is NoSQL?</h3>

            <p>
              NoSQL databases use different data models, including document,
              key-value, graph and wide-column models. MongoDB is a document
              database.
            </p>

            <div className="mongo-comparison">
              <div>
                <h4>SQL Database</h4>
                <ul>
                  <li>Tables</li>
                  <li>Rows and columns</li>
                  <li>Relational model</li>
                  <li>Structured schema</li>
                  <li>Example: MySQL</li>
                </ul>
              </div>

              <div>
                <h4>NoSQL Database</h4>
                <ul>
                  <li>Collections</li>
                  <li>Documents</li>
                  <li>Document model</li>
                  <li>Flexible schema</li>
                  <li>Example: MongoDB</li>
                </ul>
              </div>
            </div>

            <h3>Visual comparison</h3>

            <div className="mongo-diagram">
              <div className="mongo-diagram-box">SQL Database</div>
              <div className="mongo-arrow">↓</div>
              <div className="mongo-diagram-row">
                <div className="mongo-diagram-box">Table</div>
                <div className="mongo-diagram-box">Rows</div>
                <div className="mongo-diagram-box">Columns</div>
              </div>

              <div className="mongo-vs">VS</div>

              <div className="mongo-diagram-box">MongoDB</div>
              <div className="mongo-arrow">↓</div>
              <div className="mongo-diagram-row">
                <div className="mongo-diagram-box">Database</div>
                <div className="mongo-diagram-box">Collection</div>
                <div className="mongo-diagram-box">Documents</div>
              </div>
            </div>

            <div className="mongo-info">
              Neither SQL nor NoSQL is always better. The right choice depends
              on your application's data structure, consistency requirements and
              query patterns.
            </div>

            <button onClick={() => toggleComplete(2)}>
              {completed.includes(2) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* MODULE 3 */}
          <section className="mongo-lesson" id="mongo-3">
            <span className="mongo-number">MODULE 03</span>
            <h2>Database, Collections and Documents</h2>

            <p>
              MongoDB organizes information using databases, collections and
              documents.
            </p>

            <h3>1. Database</h3>
            <p>
              A database is a container that stores collections. For example, an
              application may have a database named college.
            </p>

            <h3>2. Collection</h3>
            <p>
              A collection is a group of documents. It is similar to a table in
              a relational database, although its documents do not have to share
              an identical structure.
            </p>

            <h3>3. Document</h3>
            <p>
              A document is an individual record stored as BSON. It contains
              fields and their corresponding values.
            </p>

            <h3>MongoDB structure diagram</h3>

            <div className="mongo-diagram">
              <div className="mongo-diagram-box">College Database</div>
              <div className="mongo-arrow">↓</div>
              <div className="mongo-diagram-box">Students Collection</div>
              <div className="mongo-arrow">↓</div>

              <div className="mongo-document">
                <strong>Document 1</strong>
                <pre>{`{
  name: "Ali",
  age: 21,
  marks: 85
}`}</pre>
              </div>

              <div className="mongo-document">
                <strong>Document 2</strong>
                <pre>{`{
  name: "Sara",
  age: 22,
  marks: 90
}`}</pre>
              </div>
            </div>

            <h3>Example: A student document</h3>

            <pre>
              <code>{`{
  _id: ObjectId("..."),
  name: "Ali",
  age: 21,
  course: "B.Tech",
  marks: 85
}`}</code>
            </pre>

            <div className="mongo-info">
              MongoDB automatically creates an _id field for a document if you
              do not provide one. It uniquely identifies that document within
              its collection.
            </div>

            <button onClick={() => toggleComplete(3)}>
              {completed.includes(3) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* MODULE 4 */}
          <section className="mongo-lesson" id="mongo-4">
            <span className="mongo-number">MODULE 04</span>
            <h2>JSON, BSON and ObjectId</h2>

            <h3>What is JSON?</h3>

            <p>
              JSON stands for JavaScript Object Notation. It is a text-based
              format used to exchange data between applications.
            </p>

            <pre>
              <code>{`{
  "name": "Sara",
  "age": 22,
  "isStudent": true,
  "skills": ["HTML", "CSS", "JavaScript"]
}`}</code>
            </pre>

            <h3>What is BSON?</h3>

            <p>
              BSON stands for Binary JSON. MongoDB stores documents internally
              in BSON format. BSON supports additional data types, such as dates
              and ObjectIds.
            </p>

            <h3>What is ObjectId?</h3>

            <p>
              ObjectId is a commonly used BSON type for MongoDB document
              identifiers. MongoDB generates one automatically when an _id is
              not supplied.
            </p>

            <pre>
              <code>{`{
  _id: ObjectId("65f123456789abcdef123456"),
  name: "Ali"
}`}</code>
            </pre>

            <div className="mongo-info">
              JSON is commonly used for exchanging data. BSON is the storage
              representation used by MongoDB. They are related, but they are not
              exactly the same.
            </div>

            <button onClick={() => toggleComplete(4)}>
              {completed.includes(4) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* MODULE 5 */}
          <section className="mongo-lesson" id="mongo-5">
            <span className="mongo-number">MODULE 05</span>
            <h2>Installation and MongoDB Compass</h2>

            <p>
              MongoDB can be used locally on your computer or through a cloud
              database service.
            </p>

            <h3>Option 1: MongoDB Community Server</h3>
            <p>
              You can install MongoDB Community Server on your computer and run
              a local database instance.
            </p>

            <h3>Option 2: MongoDB Compass</h3>
            <p>
              MongoDB Compass is a graphical user interface (GUI) that allows
              you to explore databases, collections and documents visually.
            </p>

            <img
              className="mongo-image"
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200"
              alt="Computer technology and hardware"
            />

            <h3>What can you do with Compass?</h3>
            <ul>
              <li>Create databases and collections.</li>
              <li>Insert and edit documents.</li>
              <li>Run queries and filters.</li>
              <li>View indexes.</li>
              <li>Explore aggregation pipelines.</li>
            </ul>

            <h3>Connect to local MongoDB</h3>

            <pre>
              <code>mongodb://127.0.0.1:27017</code>
            </pre>

            <p>
              The default MongoDB server port is 27017. This local connection
              string assumes that your MongoDB server is running with its
              default settings.
            </p>

            <button onClick={() => toggleComplete(5)}>
              {completed.includes(5) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* MODULE 6 */}
          <section className="mongo-lesson" id="mongo-6">
            <span className="mongo-number">MODULE 06</span>
            <h2>CRUD Operations</h2>

            <p>
              CRUD stands for Create, Read, Update and Delete. These are the
              four basic operations used to manage data in a database.
            </p>

            <div className="mongo-table-wrap">
              <table className="mongo-table">
                <thead>
                  <tr>
                    <th>Operation</th>
                    <th>MongoDB Method</th>
                    <th>Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Create</td>
                    <td>insertOne()</td>
                    <td>Add a document</td>
                  </tr>
                  <tr>
                    <td>Read</td>
                    <td>find()</td>
                    <td>Retrieve documents</td>
                  </tr>
                  <tr>
                    <td>Update</td>
                    <td>updateOne()</td>
                    <td>Modify a document</td>
                  </tr>
                  <tr>
                    <td>Delete</td>
                    <td>deleteOne()</td>
                    <td>Remove a document</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3>First select your database</h3>
            <pre>
              <code>{`use college`}</code>
            </pre>

            <h3>1. Create – Insert data</h3>

            <pre>
              <code>{`db.students.insertOne({
  name: "Ali",
  age: 21,
  marks: 85,
  course: "B.Tech"
})`}</code>
            </pre>

            <p>insertOne() inserts one document into the collection.</p>

            <h3>Insert multiple documents</h3>

            <pre>
              <code>{`db.students.insertMany([
  {
    name: "Sara",
    age: 22,
    marks: 90
  },
  {
    name: "Ahmed",
    age: 20,
    marks: 78
  }
])`}</code>
            </pre>

            <h3>2. Read – Retrieve data</h3>

            <pre>
              <code>{`// Get all students
db.students.find()

// Get one student
db.students.findOne({ name: "Ali" })

// Find students older than 20
db.students.find({ age: { $gt: 20 } })`}</code>
            </pre>

            <h3>3. Update – Modify data</h3>

            <pre>
              <code>{`db.students.updateOne(
  { name: "Ali" },
  { $set: { marks: 95 } }
)`}</code>
            </pre>

            <h3>4. Delete – Remove data</h3>

            <pre>
              <code>{`db.students.deleteOne({
  name: "Ahmed"
})`}</code>
            </pre>

            <div className="mongo-info">
              Practice these commands in your own test database. Be careful with
              updateMany() and deleteMany(): broad filters can affect many
              documents.
            </div>

            <button onClick={() => toggleComplete(6)}>
              {completed.includes(6) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* MODULE 7 */}
          <section className="mongo-lesson" id="mongo-7">
            <span className="mongo-number">MODULE 07</span>
            <h2>MongoDB Query Operators</h2>

            <p>Query operators help us filter documents based on conditions.</p>

            <h3>Comparison operators</h3>

            <div className="mongo-table-wrap">
              <table className="mongo-table">
                <thead>
                  <tr>
                    <th>Operator</th>
                    <th>Meaning</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>$eq</td>
                    <td>Equal to</td>
                  </tr>
                  <tr>
                    <td>$ne</td>
                    <td>Not equal to</td>
                  </tr>
                  <tr>
                    <td>$gt</td>
                    <td>Greater than</td>
                  </tr>
                  <tr>
                    <td>$gte</td>
                    <td>Greater than or equal</td>
                  </tr>
                  <tr>
                    <td>$lt</td>
                    <td>Less than</td>
                  </tr>
                  <tr>
                    <td>$lte</td>
                    <td>Less than or equal</td>
                  </tr>
                  <tr>
                    <td>$in</td>
                    <td>Matches any value in an array</td>
                  </tr>
                  <tr>
                    <td>$nin</td>
                    <td>Does not match array values</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3>Examples</h3>

            <pre>
              <code>{`// Marks greater than 80
db.students.find({
  marks: { $gt: 80 }
})

// Age less than or equal to 21
db.students.find({
  age: { $lte: 21 }
})

// Course matches either value
db.students.find({
  course: { $in: ["B.Tech", "BCA"] }
})`}</code>
            </pre>

            <h3>Logical operators</h3>

            <pre>
              <code>{`// AND
db.students.find({
  $and: [
    { age: { $gt: 18 } },
    { marks: { $gt: 80 } }
  ]
})

// OR
db.students.find({
  $or: [
    { course: "B.Tech" },
    { marks: { $gt: 90 } }
  ]
})`}</code>
            </pre>

            <div className="mongo-info">
              MongoDB also supports operators such as $not and $nor. Learn the
              comparison and logical operators first because they are used
              frequently.
            </div>

            <button onClick={() => toggleComplete(7)}>
              {completed.includes(7) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* MODULE 8 */}
          <section className="mongo-lesson" id="mongo-8">
            <span className="mongo-number">MODULE 08</span>
            <h2>Sorting, Limiting and Projection</h2>

            <h3>1. Sorting</h3>

            <p>
              sort() arranges the documents based on one or more fields. Use 1
              for ascending order and -1 for descending order.
            </p>

            <pre>
              <code>{`// Sort marks in ascending order
db.students.find().sort({ marks: 1 })

// Sort marks in descending order
db.students.find().sort({ marks: -1 })`}</code>
            </pre>

            <h3>2. Limit</h3>

            <p>limit() restricts the number of documents returned.</p>

            <pre>
              <code>{`// Get only 5 students
db.students.find().limit(5)`}</code>
            </pre>

            <h3>3. Skip</h3>

            <p>
              skip() skips a specified number of documents. It is often used in
              pagination.
            </p>

            <pre>
              <code>{`// Skip first 5 documents
db.students.find().skip(5)`}</code>
            </pre>

            <h3>4. Projection</h3>

            <p>
              Projection controls which fields are included or excluded in the
              result.
            </p>

            <pre>
              <code>{`// Show only name and marks
db.students.find(
  {},
  { name: 1, marks: 1 }
)

// Hide marks
db.students.find(
  {},
  { marks: 0 }
)`}</code>
            </pre>

            <div className="mongo-info">
              Except for the _id field, you generally cannot mix inclusion and
              exclusion fields in the same projection.
            </div>

            <button onClick={() => toggleComplete(8)}>
              {completed.includes(8) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* MODULE 9 */}
          <section className="mongo-lesson" id="mongo-9">
            <span className="mongo-number">MODULE 09</span>
            <h2>Update Operators</h2>

            <p>
              Update operators allow you to change specific fields without
              replacing the entire document.
            </p>

            <h3>$set – Set a field value</h3>
            <pre>
              <code>{`db.students.updateOne(
  { name: "Ali" },
  { $set: { city: "Jaipur" } }
)`}</code>
            </pre>

            <h3>$inc – Increase or decrease a number</h3>
            <pre>
              <code>{`db.students.updateOne(
  { name: "Ali" },
  { $inc: { marks: 5 } }
)`}</code>
            </pre>

            <h3>$unset – Remove a field</h3>
            <pre>
              <code>{`db.students.updateOne(
  { name: "Ali" },
  { $unset: { city: "" } }
)`}</code>
            </pre>

            <h3>$push – Add an item to an array</h3>
            <pre>
              <code>{`db.students.updateOne(
  { name: "Ali" },
  { $push: { skills: "React" } }
)`}</code>
            </pre>

            <h3>$addToSet – Add only if not already present</h3>
            <pre>
              <code>{`db.students.updateOne(
  { name: "Ali" },
  { $addToSet: { skills: "MongoDB" } }
)`}</code>
            </pre>

            <h3>$pull – Remove matching array items</h3>
            <pre>
              <code>{`db.students.updateOne(
  { name: "Ali" },
  { $pull: { skills: "React" } }
)`}</code>
            </pre>

            <button onClick={() => toggleComplete(9)}>
              {completed.includes(9) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* MODULE 10 */}
          <section className="mongo-lesson" id="mongo-10">
            <span className="mongo-number">MODULE 10</span>
            <h2>Indexes and Performance</h2>

            <p>
              An index is a data structure that helps MongoDB find documents
              more efficiently for supported queries.
            </p>

            <h3>Why do we need indexes?</h3>

            <p>
              Imagine a collection containing one million student records. If
              you frequently search by email, an appropriate index can make that
              query much faster.
            </p>

            <h3>Create an index</h3>

            <pre>
              <code>{`db.students.createIndex({
  email: 1
})`}</code>
            </pre>

            <h3>Descending index</h3>

            <pre>
              <code>{`db.students.createIndex({
  marks: -1
})`}</code>
            </pre>

            <h3>View indexes</h3>

            <pre>
              <code>{`db.students.getIndexes()`}</code>
            </pre>

            <h3>Delete an index</h3>

            <pre>
              <code>{`db.students.dropIndex("email_1")`}</code>
            </pre>

            <h3>Important index types</h3>

            <ul>
              <li>Single-field index</li>
              <li>Compound index</li>
              <li>Multikey index</li>
              <li>Text index</li>
              <li>Geospatial index</li>
              <li>Unique index</li>
            </ul>

            <div className="mongo-info">
              Indexes improve some read operations but require additional
              storage and can slow down writes. Create indexes according to real
              query patterns.
            </div>

            <button onClick={() => toggleComplete(10)}>
              {completed.includes(10) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* MODULE 11 */}
          <section className="mongo-lesson" id="mongo-11">
            <span className="mongo-number">MODULE 11</span>
            <h2>Aggregation Pipeline</h2>

            <p>
              Aggregation is used to process documents and calculate results
              such as totals, averages, counts and grouped summaries.
            </p>

            <h3>What is an aggregation pipeline?</h3>

            <p>
              An aggregation pipeline contains multiple stages. The output of
              one stage becomes the input of the next stage.
            </p>

            <div className="mongo-diagram">
              <div className="mongo-diagram-box">Collection</div>
              <div className="mongo-arrow">↓</div>
              <div className="mongo-diagram-box">$match</div>
              <div className="mongo-arrow">↓</div>
              <div className="mongo-diagram-box">$group</div>
              <div className="mongo-arrow">↓</div>
              <div className="mongo-diagram-box">$sort</div>
              <div className="mongo-arrow">↓</div>
              <div className="mongo-diagram-box mongo-green">Final Result</div>
            </div>

            <h3>Important aggregation stages</h3>

            <ul>
              <li>$match – filters documents.</li>
              <li>$group – groups documents and calculates values.</li>
              <li>$project – selects or computes output fields.</li>
              <li>$sort – sorts documents.</li>
              <li>$limit – limits the number of results.</li>
              <li>$unwind – expands array elements into documents.</li>
              <li>
                $lookup – performs a left outer join with another collection.
              </li>
            </ul>

            <h3>Example: Calculate average marks</h3>

            <pre>
              <code>{`db.students.aggregate([
  {
    $group: {
      _id: "$course",
      averageMarks: {
        $avg: "$marks"
      },
      totalStudents: {
        $sum: 1
      }
    }
  },
  {
    $sort: {
      averageMarks: -1
    }
  }
])`}</code>
            </pre>

            <h3>Example: Filter and group</h3>

            <pre>
              <code>{`db.students.aggregate([
  {
    $match: {
      marks: { $gte: 50 }
    }
  },
  {
    $group: {
      _id: "$course",
      totalStudents: { $sum: 1 }
    }
  }
])`}</code>
            </pre>

            <div className="mongo-info">
              Aggregation is especially useful for dashboards, reports,
              analytics and data summaries.
            </div>

            <button onClick={() => toggleComplete(11)}>
              {completed.includes(11) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* MODULE 12 */}
          <section className="mongo-lesson" id="mongo-12">
            <span className="mongo-number">MODULE 12</span>
            <h2>Relationships and Data Modeling</h2>

            <p>
              Applications often need to represent relationships between
              different types of data.
            </p>

            <h3>1. Embedded documents</h3>

            <p>
              In embedding, related information is stored inside the same
              document.
            </p>

            <pre>
              <code>{`{
  name: "Ali",
  address: {
    city: "Jaipur",
    state: "Rajasthan"
  }
}`}</code>
            </pre>

            <h3>2. References</h3>

            <p>
              In referencing, one document stores the identifier of another
              document.
            </p>

            <pre>
              <code>{`// Students collection
{
  _id: ObjectId("..."),
  name: "Ali",
  departmentId: ObjectId("...")
}

// Departments collection
{
  _id: ObjectId("..."),
  name: "Computer Science"
}`}</code>
            </pre>

            <h3>Relationship diagram</h3>

            <div className="mongo-diagram">
              <div className="mongo-diagram-box">Students Collection</div>
              <div className="mongo-arrow">↓ departmentId</div>
              <div className="mongo-diagram-box">Departments Collection</div>
            </div>

            <h3>Embedding vs Referencing</h3>

            <div className="mongo-comparison">
              <div>
                <h4>Embedding</h4>
                <p>Useful when related data is commonly accessed together.</p>
              </div>
              <div>
                <h4>Referencing</h4>
                <p>Useful when data is shared or managed independently.</p>
              </div>
            </div>

            <div className="mongo-info">
              Choose your data model based on access patterns, data size and
              update requirements. MongoDB supports both embedded documents and
              references.
            </div>

            <button onClick={() => toggleComplete(12)}>
              {completed.includes(12) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* MODULE 13 */}
          <section className="mongo-lesson" id="mongo-13">
            <span className="mongo-number">MODULE 13</span>
            <h2>MongoDB Atlas</h2>

            <p>
              MongoDB Atlas is MongoDB's managed cloud database service. It
              allows developers to create and manage database deployments
              without maintaining their own database server infrastructure.
            </p>

            <h3>Why use MongoDB Atlas?</h3>

            <ul>
              <li>Host databases in the cloud.</li>
              <li>Connect applications from different environments.</li>
              <li>Manage database users and permissions.</li>
              <li>Monitor database activity.</li>
              <li>Configure backups and security features.</li>
            </ul>

            <h3>Basic connection steps</h3>

            <ol>
              <li>Create a MongoDB Atlas account.</li>
              <li>Create a database deployment.</li>
              <li>Create a database user.</li>
              <li>Configure network access securely.</li>
              <li>Copy the application connection string.</li>
              <li>Store it in your backend environment variables.</li>
            </ol>

            <h3>Connection string example</h3>

            <pre>
              <code>{`mongodb+srv://username:password@cluster.example.mongodb.net/college`}</code>
            </pre>

            <h3>Environment variable</h3>

            <pre>
              <code>{`DATABASE_URL=mongodb+srv://username:password@cluster.example.mongodb.net/college`}</code>
            </pre>

            <div className="mongo-info">
              This is an example format, not a working connection string. Never
              expose real credentials in frontend code or commit them to GitHub.
            </div>

            <button onClick={() => toggleComplete(13)}>
              {completed.includes(13) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* MODULE 14 */}
          <section className="mongo-lesson" id="mongo-14">
            <span className="mongo-number">MODULE 14</span>
            <h2>Mongoose with Node.js</h2>

            <p>
              Mongoose is an Object Data Modeling (ODM) library for MongoDB and
              Node.js. It provides schemas, models, validation and convenient
              database methods.
            </p>

            <h3>Install Mongoose</h3>

            <pre>
              <code>npm install mongoose</code>
            </pre>

            <h3>Step 1: Connect to MongoDB</h3>

            <pre>
              <code>{`const mongoose = require("mongoose");

mongoose.connect(process.env.DATABASE_URL)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((error) => {
    console.error("Database connection failed:", error);
  });`}</code>
            </pre>

            <h3>Step 2: Create a schema</h3>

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
  age: {
    type: Number,
    min: 1
  },
  course: {
    type: String
  }
});`}</code>
            </pre>

            <h3>Step 3: Create a model</h3>

            <pre>
              <code>{`const Student = mongoose.model(
  "Student",
  studentSchema
);

module.exports = Student;`}</code>
            </pre>

            <h3>Step 4: Insert a student</h3>

            <pre>
              <code>{`const student = new Student({
  name: "Sara",
  email: "sara@example.com",
  age: 22,
  course: "B.Tech"
});

await student.save();`}</code>
            </pre>

            <h3>Step 5: Read student data</h3>

            <pre>
              <code>{`const students = await Student.find();

console.log(students);`}</code>
            </pre>

            <h3>Step 6: Update student data</h3>

            <pre>
              <code>{`await Student.findByIdAndUpdate(
  studentId,
  { age: 23 },
  { new: true, runValidators: true }
);`}</code>
            </pre>

            <h3>Step 7: Delete student data</h3>

            <pre>
              <code>{`await Student.findByIdAndDelete(studentId);`}</code>
            </pre>

            <div className="mongo-info">
              MongoDB is the database. Mongoose is a library that helps Node.js
              applications work with it. They are not the same technology.
            </div>

            <button onClick={() => toggleComplete(14)}>
              {completed.includes(14) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* MODULE 15 */}
          <section className="mongo-lesson" id="mongo-15">
            <span className="mongo-number">MODULE 15</span>
            <h2>Validation, Security and Mini Project</h2>

            <h3>What is validation?</h3>

            <p>
              Validation checks whether incoming data follows the rules expected
              by the application before saving it to the database.
            </p>

            <h3>Example Mongoose validation</h3>

            <pre>
              <code>{`const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },

  age: {
    type: Number,
    min: 1,
    max: 100
  }
});`}</code>
            </pre>

            <h3>Important database security practices</h3>

            <ul>
              <li>Use authentication and database permissions.</li>
              <li>Keep connection strings private.</li>
              <li>Use environment variables for secrets.</li>
              <li>Restrict network access.</li>
              <li>Validate incoming data.</li>
              <li>Use least-privilege database accounts.</li>
              <li>Maintain appropriate backups.</li>
            </ul>

            <h3>Final project: Student Management System</h3>

            <p>
              Build a complete database-backed application using Node.js,
              Express, MongoDB and Mongoose.
            </p>

            <h3>Project requirements</h3>

            <ul>
              <li>Create a college database.</li>
              <li>Create a students collection.</li>
              <li>Store student name, email, age and course.</li>
              <li>Implement Create, Read, Update and Delete.</li>
              <li>Add validation to student records.</li>
              <li>Connect the database with Express APIs.</li>
              <li>Test endpoints using Postman.</li>
              <li>Display student records in a React frontend.</li>
            </ul>

            <div className="mongo-info">
              <strong>Final goal:</strong> Build a full-stack student management
              application with persistent MongoDB storage.
            </div>

            <button onClick={() => toggleComplete(15)}>
              {completed.includes(15) ? "Completed ✓" : "Mark as Completed"}
            </button>
          </section>

          {/* INTERVIEW QUESTIONS */}
          <section className="mongo-lesson">
            <span className="mongo-number">INTERVIEW PREPARATION</span>
            <h2>MongoDB Interview Questions</h2>

            <div className="mongo-question">
              <h4>1. What is MongoDB?</h4>
              <p>
                MongoDB is a NoSQL document database that stores data in
                flexible BSON documents.
              </p>
            </div>

            <div className="mongo-question">
              <h4>2. What is a collection?</h4>
              <p>A collection is a group of documents in MongoDB.</p>
            </div>

            <div className="mongo-question">
              <h4>3. What is a document?</h4>
              <p>
                A document is an individual record made up of fields and values.
              </p>
            </div>

            <div className="mongo-question">
              <h4>4. What is the difference between find() and findOne()?</h4>
              <p>
                find() returns a cursor for matching documents. findOne()
                returns one matching document or null.
              </p>
            </div>

            <div className="mongo-question">
              <h4>5. What is an index?</h4>
              <p>
                An index is a data structure that can improve the efficiency of
                supported queries.
              </p>
            </div>

            <div className="mongo-question">
              <h4>6. What is aggregation?</h4>
              <p>
                Aggregation processes documents through stages to calculate and
                transform results.
              </p>
            </div>

            <div className="mongo-question">
              <h4>7. What is Mongoose?</h4>
              <p>
                Mongoose is an ODM library that provides schemas and models for
                working with MongoDB in Node.js.
              </p>
            </div>

            <div className="mongo-question">
              <h4>
                8. What is the difference between embedding and referencing?
              </h4>
              <p>
                Embedding stores related information inside a document, while
                referencing stores identifiers that point to related documents.
              </p>
            </div>
          </section>

          <section className="mongo-finish">
            <h2>Congratulations!</h2>
            <p>
              You have completed the MongoDB learning roadmap. Now practise
              queries, design your own collections and build database-driven
              applications.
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

export default MongoDBCourse;
