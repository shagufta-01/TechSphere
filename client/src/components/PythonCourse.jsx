import { useState } from "react";
import { Link } from "react-router-dom";
import "./PythonCourse.css";

const lessons = [
  {
    title: "Introduction to Python",
    description:
      "Python kya hai, iska history, features aur real-world applications.",
    content: [
      {
        heading: "What is Python?",
        text: "Python ek high-level, interpreted aur general-purpose programming language hai. Iska syntax simple aur readable hota hai, isliye beginners ke liye Python seekhna easy hota hai.",
      },
      {
        heading: "Why Learn Python?",
        text: "Python ka use web development, automation, data science, artificial intelligence, machine learning aur software development mein hota hai.",
      },
    ],
    code: `print("Hello, World!")`,
    output: `Hello, World!`,
    interview: "What is Python and why is it popular?",
  },
  {
    title: "Installing Python and Setting Up VS Code",
    description: "Python installation, interpreter, IDE aur first program.",
    content: [
      {
        heading: "Python Installation",
        text: "Python ki official website python.org se Python download aur install kar sakte hain. Installation ke time Add Python to PATH option select karna useful hota hai.",
      },
      {
        heading: "Check Python Version",
        text: "Terminal mein python --version ya py --version command run karke installation check kar sakte hain.",
      },
    ],
    code: `python --version

print("My first Python program")`,
    output: `Python 3.x.x
My first Python program`,
    interview: "What is an interpreter in Python?",
  },
  {
    title: "Python Syntax, Variables and Data Types",
    description: "Variables, naming rules, comments aur basic data types.",
    content: [
      {
        heading: "Variables",
        text: "Variable ek named storage reference hai jiske through hum program mein values ko use karte hain. Python mein variable declare karne ke liye data type likhna zaroori nahi hota.",
      },
      {
        heading: "Data Types",
        text: "Common data types: int (integer), float (decimal), str (text), bool (True/False), list, tuple, set aur dict.",
      },
    ],
    code: `name = "Ali"
age = 21
height = 5.8
is_student = True

print(name)
print(age)
print(type(height))
print(type(is_student))`,
    output: `Ali
21
<class 'float'>
<class 'bool'>`,
    interview: "What are the built-in data types in Python?",
  },
  {
    title: "Input, Output and Type Casting",
    description:
      "User se input lena, print karna aur data types convert karna.",
    content: [
      {
        heading: "Input Function",
        text: "input() function user se value receive karta hai. By default input() value ko string ke form mein return karta hai.",
      },
      {
        heading: "Type Casting",
        text: "Ek data type ko doosre data type mein convert karne ko type casting kehte hain. Examples: int(), float(), str() aur bool().",
      },
    ],
    code: `name = input("Enter your name: ")
age = int(input("Enter your age: "))

print("Hello", name)
print("Next year age:", age + 1)`,
    output: `Enter your name: Sara
Enter your age: 20
Hello Sara
Next year age: 21`,
    interview: "What is type casting in Python?",
  },
  {
    title: "Operators in Python",
    description:
      "Arithmetic, comparison, logical, assignment aur membership operators.",
    content: [
      {
        heading: "Types of Operators",
        text: "Arithmetic: +, -, *, /, //, %, **. Comparison: ==, !=, >, <, >=, <=. Logical: and, or, not. Membership: in, not in.",
      },
      {
        heading: "Example",
        text: "Operators values par calculations aur comparisons perform karne mein help karte hain.",
      },
    ],
    code: `a = 10
b = 3

print(a + b)
print(a // b)
print(a % b)
print(a > b)
print(a > 5 and b < 5)`,
    output: `13
3
1
True
True`,
    interview: "What is the difference between / and // operators?",
  },
  {
    title: "Conditional Statements",
    description: "if, elif, else aur nested conditions.",
    content: [
      {
        heading: "Decision Making",
        text: "Conditional statements program ko condition ke according different decisions lene dete hain.",
      },
      {
        heading: "Python Indentation",
        text: "Python code blocks ko define karne ke liye indentation use karta hai. Normally 4 spaces use kiye jaate hain.",
      },
    ],
    code: `marks = 75

if marks >= 90:
    print("Grade A")
elif marks >= 60:
    print("Grade B")
else:
    print("Grade C")`,
    output: `Grade B`,
    interview: "What is indentation in Python?",
  },
  {
    title: "Loops in Python",
    description: "for loop, while loop, range(), break, continue aur pass.",
    content: [
      {
        heading: "What is a Loop?",
        text: "Loop ka use kisi code ko repeatedly execute karne ke liye hota hai.",
      },
      {
        heading: "For and While Loops",
        text: "for loop sequence ke elements par iterate karta hai. while loop tab tak execute hota hai jab tak condition True hoti hai.",
      },
    ],
    code: `for i in range(1, 6):
    print(i)

count = 1
while count <= 3:
    print("Python")
    count += 1`,
    output: `1
2
3
4
5
Python
Python
Python`,
    interview: "What is the difference between for and while loops?",
  },
  {
    title: "Strings and String Methods",
    description: "String indexing, slicing aur useful string methods.",
    content: [
      {
        heading: "Strings",
        text: "String characters ka sequence hota hai. Python mein strings immutable hoti hain, iska matlab original string ko directly modify nahi kar sakte.",
      },
      {
        heading: "String Methods",
        text: "Useful methods: upper(), lower(), title(), strip(), replace(), split(), find() aur join().",
      },
    ],
    code: `name = "  python programming  "

print(name.strip())
print(name.upper())
print(name.replace("python", "Java"))
print(name[0:6])`,
    output: `python programming
  PYTHON PROGRAMMING
  Java programming
  python`,
    interview: "Are Python strings mutable or immutable?",
  },
  {
    title: "Lists, Tuples, Sets and Dictionaries",
    description: "Python ke important collection data structures.",
    content: [
      {
        heading: "List",
        text: "List ordered aur mutable collection hoti hai. Example: fruits = ['apple', 'banana'].",
      },
      {
        heading: "Tuple",
        text: "Tuple ordered hoti hai, lekin immutable hoti hai. Example: point = (10, 20).",
      },
      {
        heading: "Set",
        text: "Set unique elements store karta hai. Ismein duplicate values nahi hoti.",
      },
      {
        heading: "Dictionary",
        text: "Dictionary key-value pairs store karti hai. Example: student = {'name': 'Ali', 'age': 20}.",
      },
    ],
    code: `fruits = ["Apple", "Mango"]
point = (10, 20)
numbers = {1, 2, 2, 3}
student = {"name": "Ali", "age": 20}

print(fruits)
print(point)
print(numbers)
print(student["name"])`,
    output: `['Apple', 'Mango']
(10, 20)
{1, 2, 3}
Ali`,
    interview: "Difference between list, tuple, set and dictionary?",
  },
  {
    title: "Functions in Python",
    description: "Functions, parameters, arguments, return aur lambda.",
    content: [
      {
        heading: "What is a Function?",
        text: "Function reusable code ka block hota hai. Isse code organized hota hai aur repeated code likhne ki zaroorat kam hoti hai.",
      },
      {
        heading: "Function Components",
        text: "def keyword se function define hota hai. Parameters input receive karte hain aur return statement result wapas deta hai.",
      },
    ],
    code: `def add(a, b):
    return a + b

result = add(10, 20)
print(result)

square = lambda x: x * x
print(square(5))`,
    output: `30
25`,
    interview: "What is the difference between print and return?",
  },
  {
    title: "Object-Oriented Programming (OOP)",
    description:
      "Class, object, constructor, inheritance, encapsulation aur polymorphism.",
    content: [
      {
        heading: "Class and Object",
        text: "Class ek blueprint hoti hai aur object us class ka instance hota hai. Class ke andar attributes aur methods define kar sakte hain.",
      },
      {
        heading: "OOP Concepts",
        text: "OOP ke main concepts hain Encapsulation, Inheritance, Polymorphism aur Abstraction.",
      },
    ],
    code: `class Student:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def introduce(self):
        print("My name is", self.name)

student1 = Student("Sara", 20)
student1.introduce()`,
    output: `My name is Sara`,
    interview: "What is the difference between a class and an object?",
  },
  {
    title: "Modules, Packages and pip",
    description:
      "Python modules import karna, packages aur external libraries.",
    content: [
      {
        heading: "Modules",
        text: "Module ek Python file hoti hai jisme reusable functions, variables aur classes ho sakte hain.",
      },
      {
        heading: "pip",
        text: "pip Python ka package installer hai. Iski help se external libraries install kar sakte hain.",
      },
    ],
    code: `import math

print(math.sqrt(25))
print(math.pi)

# Terminal command:
# pip install requests`,
    output: `5.0
3.141592653589793`,
    interview: "What is pip in Python?",
  },
  {
    title: "File Handling and Exception Handling",
    description: "Files read/write karna aur errors handle karna.",
    content: [
      {
        heading: "File Handling",
        text: "Python mein open() function se files open kar sakte hain. Common modes: r (read), w (write), a (append). with statement file ko safely close karne mein help karta hai.",
      },
      {
        heading: "Exception Handling",
        text: "try aur except ka use runtime errors handle karne ke liye hota hai. finally block cleanup ke liye use hota hai.",
      },
    ],
    code: `with open("notes.txt", "w") as file:
    file.write("Learning Python")

try:
    number = int("abc")
except ValueError:
    print("Invalid number")`,
    output: `Invalid number`,
    interview: "What is exception handling?",
  },
  {
    title: "Advanced Python Concepts",
    description:
      "Comprehensions, iterators, generators, decorators aur virtual environments.",
    content: [
      {
        heading: "List Comprehension",
        text: "List comprehension concise syntax se new list create karne ka tarika hai.",
      },
      {
        heading: "Generators",
        text: "Generator yield keyword ke through values one by one produce karta hai. Ye large data ke saath memory efficient ho sakta hai.",
      },
      {
        heading: "Virtual Environment",
        text: "Virtual environment har project ki dependencies ko separately manage karne mein help karta hai.",
      },
    ],
    code: `squares = [x * x for x in range(1, 6)]
print(squares)

def generate_numbers():
    for i in range(3):
        yield i

for number in generate_numbers():
    print(number)`,
    output: `[1, 4, 9, 16, 25]
0
1
2`,
    interview: "What is a generator in Python?",
  },
  {
    title: "Python Applications and Projects",
    description:
      "Python ka use AI, automation, web development aur data science mein.",
    content: [
      {
        heading: "Where is Python Used?",
        text: "Python ka use Django aur Flask ke saath web development, Pandas aur NumPy ke saath data analysis, TensorFlow aur PyTorch ke saath machine learning, aur automation scripts mein hota hai.",
      },
      {
        heading: "Beginner Projects",
        text: "Calculator, number guessing game, quiz application, to-do list aur student management system se practice start kar sakte hain.",
      },
    ],
    code: `import random

secret = random.randint(1, 10)
guess = int(input("Guess a number: "))

if guess == secret:
    print("Correct guess!")
else:
    print("Try again!")`,
    output: `Guess a number: 5
Try again!`,
    interview: "Name some real-world applications of Python.",
  },
];

function PythonCourse() {
  const [completed, setCompleted] = useState([]);

  const toggleComplete = (index) => {
    setCompleted((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index],
    );
  };

  const progress = Math.round((completed.length / lessons.length) * 100);

  return (
    <div className="python-page">
      <header className="python-header">
        <Link to="/" className="python-back">
          ← Back to Home
        </Link>
        <span className="python-label">PROGRAMMING COURSE</span>
        <h1>Python Programming</h1>
        <p>
          Learn Python from scratch and build a strong foundation in
          programming, automation, AI and data science.
        </p>

        <div className="python-stats">
          <span>15 Modules</span>
          <span>Beginner to Advanced</span>
          <span>Practical Examples</span>
        </div>
      </header>

      <div className="python-layout">
        <aside className="python-sidebar">
          <h3>Course Content</h3>

          <div className="python-progress">
            <div className="python-progress-text">
              <span>Your Progress</span>
              <strong>{progress}%</strong>
            </div>
            <div className="python-progress-track">
              <div style={{ width: `${progress}%` }} />
            </div>
            <small>
              {completed.length} of {lessons.length} completed
            </small>
          </div>

          <nav>
            {lessons.map((lesson, index) => (
              <a href={`#python-${index + 1}`} key={lesson.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {lesson.title}
                {completed.includes(index) && <b>✓</b>}
              </a>
            ))}
          </nav>
        </aside>

        <main className="python-content">
          <section className="python-intro">
            <h2>Welcome to Python!</h2>
            <p>
              Python seekhne ka best way hai concepts ko samajhna, code likhna
              aur khud experiments karna. Chalo step by step start karte hain.
            </p>
            <img
              src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200"
              alt="Programming code on a computer screen"
            />
            <h3>How Python Code Works</h3>
            <div className="python-diagram">
              <div>Your Code (.py file)</div>
              <span>↓</span>
              <div>Python Interpreter</div>
              <span>↓</span>
              <div>Program Execution</div>
              <span>↓</span>
              <div>Output</div>
            </div>
          </section>

          {lessons.map((lesson, index) => (
            <section
              className="python-lesson"
              id={`python-${index + 1}`}
              key={lesson.title}
            >
              <div className="python-lesson-top">
                <span>MODULE {String(index + 1).padStart(2, "0")}</span>
                {completed.includes(index) && (
                  <span className="python-done">Completed</span>
                )}
              </div>

              <h2>{lesson.title}</h2>
              <p className="python-description">{lesson.description}</p>

              {lesson.content.map((item) => (
                <div className="python-topic" key={item.heading}>
                  <h3>{item.heading}</h3>
                  <p>{item.text}</p>
                </div>
              ))}

              <h3>Code Example</h3>
              <pre className="python-code">
                <code>{lesson.code}</code>
              </pre>

              <h3>Expected Output</h3>
              <pre className="python-output">
                <code>{lesson.output}</code>
              </pre>

              <div className="python-interview">
                <strong>Interview Question</strong>
                <p>{lesson.interview}</p>
              </div>

              <button
                className={
                  completed.includes(index)
                    ? "python-complete completed"
                    : "python-complete"
                }
                onClick={() => toggleComplete(index)}
              >
                {completed.includes(index) ? "✓ Completed" : "Mark as Complete"}
              </button>
            </section>
          ))}

          <section className="python-finish">
            <h2>Congratulations!</h2>
            <p>
              You have reached the end of the Python fundamentals course. Now
              practice the concepts and build your own projects.
            </p>
            <Link to="/courses">Explore More Courses</Link>
          </section>
        </main>
      </div>
    </div>
  );
}

export default PythonCourse;
