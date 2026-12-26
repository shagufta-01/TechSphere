const modules = [
  {
    id: 1,
    title: "Introduction to Web Development",
    description:
      "Understand how websites work, how browsers communicate with servers, and how frontend and backend technologies work together.",
    level: "Beginner",
    topics: [
      "What is Web Development?",
      "Internet vs WWW",
      "Frontend, Backend & Full Stack",
      "Client-Server Architecture",
      "DNS, HTTP & HTTPS",
    ],
    sections: [
      {
        title: "1. What is Web Development?",
        paragraphs: [
          "Web development is the process of creating websites and web applications that people access through a browser. It includes planning, designing, coding, testing and maintaining websites.",
          "A website can be simple, like a personal portfolio, or complex, like an online shopping platform. Web developers use different technologies to make websites attractive, interactive, secure and useful.",
          "For example, when you open an online shopping website, you can view products, search for items, add products to a cart and make payments. All these features are created using web development.",
        ],
        example:
          "Real-world example: When you book a train ticket online, the website displays trains, checks seat availability, stores passenger details and confirms your booking. Different parts of the application work together to complete this process.",
      },
      {
        title: "2. Internet vs World Wide Web",
        paragraphs: [
          "The Internet is a worldwide network that connects computers, servers, mobile phones and other devices. It provides the infrastructure through which devices communicate.",
          "The World Wide Web (WWW) is a collection of websites and web pages that we access using the Internet and a web browser.",
          "The Internet and the Web are not the same. The Internet is the network; the Web is one of the services that runs on that network. Email, online gaming and file transfer can also use the Internet.",
        ],
        comparison: [
          ["Internet", "World Wide Web"],
          [
            "A global network of connected devices.",
            "A collection of connected web pages and websites.",
          ],
          [
            "Provides the communication infrastructure.",
            "Uses the Internet to deliver web content.",
          ],
          [
            "Supports email, file transfer, web and more.",
            "Accessed mainly through browsers.",
          ],
        ],
        example:
          "Think of the Internet as a road network and the Web as the vehicles and destinations using those roads.",
      },
      {
        title: "3. Frontend, Backend and Full Stack",
        paragraphs: [
          "Frontend is the part of a website that users can see and interact with. It includes buttons, menus, forms, images, text and page layouts. HTML structures the content, CSS styles it and JavaScript adds interaction.",
          "Backend is the server-side part of an application. It handles business logic, authentication, data processing, APIs and communication with databases.",
          "A database stores application data, such as user accounts, products, orders and messages.",
          "A full-stack developer works with both frontend and backend technologies and understands how the complete application operates.",
        ],
        concepts: [
          {
            title: "Frontend",
            description: "The user-facing part of a website.",
            extra: "HTML, CSS, JavaScript, React",
          },
          {
            title: "Backend",
            description: "Handles requests, logic and server operations.",
            extra: "Node.js, Express.js",
          },
          {
            title: "Database",
            description: "Stores and retrieves application information.",
            extra: "MongoDB, MySQL",
          },
          {
            title: "Full Stack",
            description: "Combines frontend, backend and database skills.",
            extra: "Complete application development",
          },
        ],
        example:
          "In a food delivery app, the menu and cart are frontend features. Calculating the bill and processing an order are backend tasks. Restaurant details and orders are stored in a database.",
      },
      {
        title: "4. How a Website Works: Client-Server Architecture",
        paragraphs: [
          "A client is a device or application that requests a service. Your browser is commonly the client when you visit a website.",
          "A server is a computer or software that receives requests, processes them and sends responses. A server may retrieve information from a database before responding.",
          "The client-server model allows users to access information and services without storing the entire application on their own device.",
        ],
        diagram: [
          [
            "1. Client / Browser",
            "User opens a website and sends a request.",
            "client-box",
          ],
          [
            "2. Web Server",
            "Receives the request and runs application logic.",
            "server-box",
          ],
          [
            "3. Database",
            "Stores or retrieves the required information.",
            "database-box",
          ],
          [
            "4. Response",
            "Server sends data back to the browser.",
            "response-box",
          ],
        ],
        code: `Browser  →  HTTP Request  →  Server
Server   →  Database Query  →  Database
Server   ←  Database Result  ←  Database
Browser  ←  HTTP Response  ←  Server`,
        example:
          "When you log in, the browser sends your login details to the server over a secure connection. The server checks the details, may verify the user against the database, and returns a success or error response.",
      },
      {
        title: "5. Domain Name, DNS, HTTP and HTTPS",
        paragraphs: [
          "A domain name is the human-readable address of a website, such as example.com. It is easier to remember than a server's IP address.",
          "DNS stands for Domain Name System. It helps translate a domain name into the IP address that computers use to locate a server.",
          "HTTP stands for Hypertext Transfer Protocol. It defines how browsers and servers exchange web requests and responses.",
          "HTTPS is the secure version of HTTP. It uses TLS encryption to protect information while it travels between the browser and server. This is especially important for passwords and payment information.",
        ],
        concepts: [
          {
            title: "Domain",
            description: "The readable address of a website.",
            extra: "example.com",
          },
          {
            title: "DNS",
            description: "Finds the IP address associated with a domain.",
            extra: "Like a contact list for websites",
          },
          {
            title: "HTTP",
            description: "Rules for exchanging web requests and responses.",
            extra: "http://",
          },
          {
            title: "HTTPS",
            description: "Encrypted communication between client and server.",
            extra: "https://",
          },
        ],
        example:
          "When you type a website address, DNS helps the browser find the correct server. The browser then sends an HTTP or HTTPS request to retrieve the website.",
      },
    ],
    practice: [
      "Explain web development in your own words.",
      "Write three differences between the Internet and WWW.",
      "Draw a diagram showing frontend, backend and database.",
      "Explain what happens after you enter a website address in your browser.",
    ],
    interview: [
      [
        "What is web development?",
        "Web development is the process of building and maintaining websites and web applications.",
      ],
      [
        "What is the difference between frontend and backend?",
        "Frontend is the user-facing part of an application. Backend handles server-side logic, data processing and database communication.",
      ],
      [
        "What is DNS?",
        "DNS translates domain names into IP addresses so browsers can locate servers.",
      ],
      [
        "What is the difference between HTTP and HTTPS?",
        "HTTPS uses TLS encryption to protect data exchanged between a browser and server.",
      ],
    ],
  },
  {
    id: 2,
    title: "HTML5",
    description:
      "Learn how to structure web pages using HTML elements, semantic tags, forms, tables, media and accessibility.",
    level: "Beginner",
    topics: [
      "HTML Introduction",
      "Elements & Attributes",
      "Headings & Paragraphs",
      "Links & Images",
      "Lists & Tables",
      "Forms",
      "Semantic HTML",
      "Accessibility",
    ],
    sections: [
      {
        title: "1. What is HTML?",
        paragraphs: [
          "HTML stands for HyperText Markup Language. It is the standard markup language used to create the structure of web pages.",
          "HTML is not a programming language because it does not provide general-purpose programming logic such as loops and conditions. Instead, it uses elements and tags to describe the meaning and structure of content.",
          "A browser reads HTML and turns it into the page that users see. HTML can define headings, paragraphs, links, images, forms, tables and many other content types.",
        ],
        example:
          "Imagine a house. HTML is like the structure of the house: walls, rooms, doors and windows. CSS will later make it look beautiful, while JavaScript will add interactive behaviour.",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My First Page</title>
</head>
<body>
  <h1>Welcome to HTML</h1>
  <p>This is my first webpage.</p>
</body>
</html>`,
      },
      {
        title: "2. HTML Elements, Tags and Attributes",
        paragraphs: [
          "An HTML tag is written inside angle brackets. Most elements have an opening tag, content and a closing tag. For example, a paragraph uses <p> to start and </p> to end.",
          "An HTML element is the complete structure, including its tags and content. Some elements, such as <img> and <br>, are void elements and do not have closing tags.",
          "Attributes provide additional information about an element. They are usually written in the opening tag. For example, the href attribute specifies the destination of a link, and src specifies the location of an image.",
        ],
        example:
          'In <a href="https://example.com">Visit website</a>, the a element creates a link and href tells the browser where the link should go.',
        code: `<h1>My Profile</h1>
<p>I am learning web development.</p>
<a href="https://example.com">Visit website</a>
<img src="profile.jpg" alt="Profile photo">`,
      },
      {
        title: "3. Headings, Paragraphs, Links and Images",
        paragraphs: [
          "HTML provides six heading levels, from <h1> to <h6>. Use headings to create a logical content hierarchy, not just to change text size.",
          "The <p> element represents a paragraph. Browsers normally display paragraphs as separate blocks of text.",
          "The <a> element creates a hyperlink. Its href attribute defines the destination. Links can connect pages on the same website or external websites.",
          "The <img> element displays an image. The src attribute identifies the image file, while alt provides alternative text for people who cannot see the image or when the image fails to load.",
        ],
        example:
          "A college website might use an h1 for the college name, h2 for sections such as Courses and Admissions, and paragraphs to explain each section.",
        code: `<h1>About Our College</h1>
<h2>Our Courses</h2>
<p>We offer technology courses.</p>

<a href="courses.html">Explore courses</a>

<img src="campus.jpg"
     alt="College campus building"
     width="400">`,
      },
      {
        title: "4. Lists and Tables",
        paragraphs: [
          "HTML supports ordered lists using <ol> and unordered lists using <ul>. Each list item is written inside an <li> element.",
          "Use an ordered list when sequence matters, such as instructions. Use an unordered list when the order is not important, such as a list of skills.",
          "Tables display structured data in rows and columns. A table uses <table>, rows use <tr>, header cells use <th> and data cells use <td>.",
          "Tables should be used for tabular information, not for arranging the visual layout of an entire webpage.",
        ],
        example:
          "A student result sheet is a good use of a table because names, subjects and marks are related data arranged in rows and columns.",
        code: `<h2>My Skills</h2>
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>

<table>
  <tr>
    <th>Name</th>
    <th>Marks</th>
  </tr>
  <tr>
    <td>Ayesha</td>
    <td>85</td>
  </tr>
</table>`,
      },
      {
        title: "5. HTML Forms",
        paragraphs: [
          "Forms collect information from users. Common examples include login pages, registration forms, contact forms and search boxes.",
          "The <form> element groups form controls. The <label> element gives a control a readable name. Inputs collect values, and the type attribute determines what kind of value an input accepts.",
          "The name attribute identifies a field when form data is submitted. The required attribute tells the browser that a value must be provided before submission.",
          "Client-side validation improves the user experience, but the server must also validate submitted data because browser-side checks can be bypassed.",
        ],
        example:
          "A registration form may ask for a student's name, email, password and course selection. The browser collects these values and sends them to the server when the form is submitted.",
        code: `<form>
  <label for="name">Full Name</label>
  <input id="name" name="name"
         type="text" required>

  <label for="email">Email</label>
  <input id="email" name="email"
         type="email" required>

  <label for="course">Course</label>
  <select id="course" name="course">
    <option>MERN Stack</option>
    <option>Python</option>
  </select>

  <button type="submit">Register</button>
</form>`,
      },
      {
        title: "6. Semantic HTML and Accessibility",
        paragraphs: [
          "Semantic HTML means choosing elements according to the meaning of their content. For example, <header> represents introductory content, <nav> represents navigation links, <main> contains the main content, and <footer> represents footer information.",
          "Semantic elements make page structure easier for developers to understand. They also help browsers, search engines and assistive technologies interpret content.",
          "Accessibility means making websites usable by people with different abilities. Useful practices include meaningful alt text, labels for form controls, keyboard-friendly navigation, readable contrast and logical heading order.",
          "A <div> is a generic container. It is useful when no more meaningful semantic element fits, but it should not replace semantic elements unnecessarily.",
        ],
        example:
          "Instead of putting every part of a news page inside generic div elements, use header for the site heading, nav for navigation, main for the article and footer for copyright information.",
        code: `<header>
  <h1>My News Website</h1>
</header>

<nav>
  <a href="/">Home</a>
  <a href="/about">About</a>
</nav>

<main>
  <article>
    <h2>Technology News</h2>
    <p>Latest technology updates...</p>
  </article>
</main>

<footer>
  <p>Copyright 2026</p>
</footer>`,
      },
    ],
    practice: [
      "Create a personal profile webpage using headings and paragraphs.",
      "Add at least two images with meaningful alt text.",
      "Create an ordered list of your daily learning activities.",
      "Build a student registration form with name, email and course fields.",
      "Create a semantic webpage using header, nav, main, section and footer.",
    ],
    interview: [
      [
        "What is HTML?",
        "HTML is a markup language used to structure content on web pages.",
      ],
      [
        "What is the difference between an element and an attribute?",
        "An element defines a piece of page structure. An attribute provides additional information or configuration for an element.",
      ],
      [
        "What is semantic HTML?",
        "Semantic HTML uses meaningful elements such as header, nav, main and article to describe the purpose of content.",
      ],
      [
        "Why is the alt attribute important?",
        "It provides alternative text for images and improves accessibility when an image cannot be seen or loaded.",
      ],
      [
        "What is the difference between id and class?",
        "An id identifies a unique element in a page, while a class can be shared by multiple elements.",
      ],
    ],
  },
  {
    id: 3,
    title: "CSS3",
    description:
      "Style web pages with colours, typography, layouts, Flexbox, Grid, responsive design and animations.",
    level: "Beginner to Intermediate",
    topics: [
      "What is CSS?",
      "Selectors",
      "Colours & Typography",
      "Box Model",
      "Display & Position",
      "Flexbox",
      "CSS Grid",
      "Responsive Design",
      "Transitions",
    ],
    sections: [
      {
        title: "1. What is CSS?",
        paragraphs: [
          "CSS stands for Cascading Style Sheets. It controls how HTML elements look on a webpage, including colours, fonts, spacing, borders, sizes and layout.",
          "HTML creates the structure of a page, while CSS controls its presentation. Keeping structure and styling separate makes websites easier to maintain.",
          "CSS can be added inline, inside a style element, or through an external stylesheet. External CSS is commonly preferred for larger projects because it can be reused across pages.",
        ],
        example:
          "HTML creates a heading. CSS can make that heading orange, larger, centred and spaced away from the paragraph below it.",
        code: `/* style.css */
h1 {
  color: #f97316;
  font-size: 36px;
  text-align: center;
}`,
      },
      {
        title: "2. CSS Selectors and Specificity",
        paragraphs: [
          "A CSS selector identifies which HTML elements should receive a style. An element selector targets tags such as p or h1. A class selector begins with a dot, and an id selector begins with a hash.",
          "A class can be reused on many elements. An id should identify one unique element in a document.",
          "When multiple CSS rules target the same element, the cascade decides which rule applies. Specificity is one part of that decision. Inline styles and important declarations can also affect the result, so avoid relying on excessive !important declarations.",
        ],
        example:
          "Use a class such as .card for every product card, rather than creating a separate id for every card.",
        code: `/* Element selector */
p { color: #475569; }

/* Class selector */
.card { padding: 20px; }

/* ID selector */
#main-title { color: navy; }`,
      },
      {
        title: "3. CSS Box Model",
        paragraphs: [
          "Every element is displayed as a box. The CSS box model describes the space occupied by that box.",
          "Content is the actual text or image. Padding is the space between the content and border. Border surrounds the padding and content. Margin is the space outside the border.",
          "The default content-box sizing model adds padding and border outside the declared width. Using box-sizing: border-box makes the declared width include content, padding and border, which often makes layouts easier to manage.",
        ],
        example:
          "If a card has a width of 300px, 20px padding on both sides and a 2px border on both sides, its outer width is larger than 300px under content-box sizing.",
        code: `* {
  box-sizing: border-box;
}

.card {
  width: 300px;
  padding: 20px;
  border: 2px solid #ddd;
  margin: 16px;
}`,
      },
      {
        title: "4. Display, Position and Layout",
        paragraphs: [
          "The display property controls how an element participates in layout. Block elements generally start on a new line and take available width. Inline elements flow within text. Inline-block elements flow inline but can have dimensions.",
          "The position property controls how an element is placed. Static is the normal flow. Relative keeps the element in normal flow but allows offsetting. Absolute positions an element relative to its positioned ancestor. Fixed positions relative to the viewport. Sticky behaves like relative until a scroll threshold is reached.",
          "Flexbox is designed mainly for arranging items along one dimension: a row or a column. Grid is designed for two-dimensional layouts involving rows and columns.",
        ],
        example:
          "A navigation bar is often built with Flexbox. A photo gallery with several rows and columns is often built with CSS Grid.",
        code: `.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}`,
      },
      {
        title: "5. Flexbox and CSS Grid",
        paragraphs: [
          "Flexbox helps distribute space and align items inside a container. The main axis is controlled by flex-direction. justify-content aligns items along the main axis, while align-items aligns them along the cross axis.",
          "CSS Grid lets developers define columns and rows. The grid-template-columns property defines column sizes, and gap creates spacing between grid items.",
          "Both systems can be combined. For example, Grid can arrange product cards, while Flexbox can align the content inside each card.",
        ],
        example:
          "A responsive product catalogue can use Grid to display three cards on a desktop and one card per row on a small mobile screen.",
        code: `.products {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

@media (max-width: 700px) {
  .products {
    grid-template-columns: 1fr;
  }
}`,
      },
      {
        title: "6. Responsive Design, Media Queries and Transitions",
        paragraphs: [
          "Responsive design means creating pages that adapt to different screen sizes and devices. A responsive website should be usable on mobile phones, tablets and desktops.",
          "Use flexible widths, relative units, responsive images and layout systems such as Flexbox and Grid. The viewport meta tag helps mobile browsers display pages at the device width.",
          "Media queries apply CSS only when specified conditions are met, such as a maximum viewport width.",
          "Transitions animate changes in CSS properties over time. They can make hover and focus interactions feel smoother, but should not make important information difficult to access.",
        ],
        example:
          "A desktop page may show a three-column layout, while the same page changes to one column on a mobile phone.",
        code: `/* In the HTML head:
<meta name="viewport"
 content="width=device-width, initial-scale=1.0">
*/

.button {
  background: #f97316;
  transition: background 0.3s ease;
}

.button:hover {
  background: #c2410c;
}

@media (max-width: 600px) {
  .container {
    padding: 12px;
  }
}`,
      },
    ],
    practice: [
      "Style your HTML profile page using an external CSS file.",
      "Create a product card with padding, margin, border and shadow.",
      "Build a navigation bar using Flexbox.",
      "Create a three-column gallery using Grid.",
      "Make your page responsive for mobile screens.",
    ],
    interview: [
      [
        "What is CSS?",
        "CSS is a stylesheet language used to control the appearance and layout of HTML documents.",
      ],
      [
        "Explain the box model.",
        "The box model consists of content, padding, border and margin.",
      ],
      [
        "What is the difference between Flexbox and Grid?",
        "Flexbox is mainly one-dimensional, while Grid is two-dimensional and handles rows and columns together.",
      ],
      [
        "What is a media query?",
        "A media query applies CSS rules when conditions such as viewport width or device preferences match.",
      ],
      [
        "What is the difference between margin and padding?",
        "Padding is space inside the border; margin is space outside the border.",
      ],
    ],
  },
  {
    id: 4,
    title: "JavaScript",
    description:
      "Make webpages interactive and learn programming fundamentals, DOM manipulation, asynchronous JavaScript and APIs.",
    level: "Beginner to Intermediate",
    topics: [
      "JavaScript Introduction",
      "Variables & Data Types",
      "Operators",
      "Conditions & Loops",
      "Functions",
      "Arrays & Objects",
      "DOM",
      "Events",
      "Promises & Fetch API",
    ],
    sections: [
      {
        title: "1. What is JavaScript?",
        paragraphs: [
          "JavaScript is a programming language commonly used to add behaviour and interactivity to websites. It can respond to user actions, update page content, validate forms and communicate with servers.",
          "HTML defines the structure, CSS defines the appearance, and JavaScript controls behaviour. Modern JavaScript is also used on servers through environments such as Node.js.",
          "JavaScript runs in browsers and is supported by all major modern browser engines. It is not the same language as Java, despite the similar names.",
        ],
        example:
          "When a user clicks an Add to Cart button, JavaScript can update the cart count without reloading the entire page.",
        code: `const button = document.querySelector("#welcome");

button.addEventListener("click", () => {
  alert("Welcome to JavaScript!");
});`,
      },
      {
        title: "2. Variables, Data Types and Operators",
        paragraphs: [
          "Variables store values that a program can use later. JavaScript provides let for values that may be reassigned and const for bindings that should not be reassigned. var is an older declaration style and is generally avoided in modern code.",
          "Common primitive data types include string, number, boolean, undefined, null, bigint and symbol. Objects and arrays are reference types.",
          "Operators perform actions on values. Arithmetic operators perform calculations, comparison operators compare values, and logical operators combine conditions.",
          "Use === for strict equality in most situations because it compares values without automatically converting their types.",
        ],
        example:
          "A shopping cart can store the product price in a number variable and the product name in a string variable.",
        code: `const productName = "Laptop";
let price = 45000;
const inStock = true;

const quantity = 2;
const total = price * quantity;

console.log(productName);
console.log(total);`,
      },
      {
        title: "3. Conditions, Loops and Functions",
        paragraphs: [
          "Conditional statements allow a program to make decisions. if, else if and else execute different code depending on whether conditions are true or false. switch is useful when comparing one expression against several possible cases.",
          "Loops repeat instructions. A for loop is useful when the number of repetitions is known. while repeats as long as a condition remains true. for...of is useful for iterating over iterable values such as arrays.",
          "A function is a reusable block of code. It can accept parameters and return a result. Arrow functions provide a shorter function syntax and have different this behaviour from traditional function expressions.",
        ],
        example:
          "A result system can use an if statement to decide whether a student has passed. A loop can calculate the total marks of several subjects.",
        code: `function calculateTotal(a, b, c) {
  return a + b + c;
}

const total = calculateTotal(80, 75, 90);

if (total >= 200) {
  console.log("Good result");
} else {
  console.log("Keep practising");
}

for (let i = 1; i <= 5; i++) {
  console.log(i);
}`,
      },
      {
        title: "4. Arrays and Objects",
        paragraphs: [
          "An array stores an ordered collection of values. Array indexes start at zero. Arrays provide methods such as push, pop, map, filter and find.",
          "map creates a new array by transforming each item. filter creates a new array containing items that pass a condition. find returns the first matching item.",
          "An object stores related information as key-value pairs. Objects are useful for representing entities such as a student, product or user.",
          "Destructuring allows values to be extracted from arrays or objects into variables.",
        ],
        example:
          "An e-commerce application can store a list of products in an array. Each product can be represented by an object containing its name, price and category.",
        code: `const products = [
  { name: "Phone", price: 20000 },
  { name: "Laptop", price: 50000 },
  { name: "Mouse", price: 800 }
];

const affordable = products.filter(
  product => product.price < 25000
);

console.log(affordable);`,
      },
      {
        title: "5. DOM Manipulation and Events",
        paragraphs: [
          "DOM stands for Document Object Model. The browser creates a tree-like representation of the HTML document. JavaScript can use the DOM API to find elements and change their content, attributes, styles or structure.",
          "Methods such as querySelector and getElementById select elements. textContent changes text, classList manages CSS classes, and createElement creates new elements.",
          "An event is an action or occurrence that the browser can detect, such as a click, key press, form submission or page load. addEventListener attaches a function that runs when an event occurs.",
          "Avoid inserting untrusted user input using innerHTML because it can create cross-site scripting risks. textContent is safer when displaying plain text.",
        ],
        example:
          "A to-do list can use a click event to add a task and a button event to mark a task as completed.",
        code: `const heading = document.querySelector("#title");
const button = document.querySelector("#change");

button.addEventListener("click", () => {
  heading.textContent = "JavaScript updated this text!";
});`,
      },
      {
        title: "6. Asynchronous JavaScript, Promises and Fetch API",
        paragraphs: [
          "JavaScript often needs to wait for work that takes time, such as requesting data from a server. Asynchronous programming allows other work to continue while that operation is pending.",
          "A Promise represents the eventual result of an asynchronous operation. It can be pending, fulfilled or rejected.",
          "async functions make promise-based code easier to read. await pauses execution inside an async function until a promise settles.",
          "The Fetch API sends network requests and returns a Promise. A response must be checked because HTTP error statuses do not automatically reject the fetch promise. Calling response.json() also returns a Promise.",
        ],
        example:
          "A weather application can request current weather information from a server and display the result after the response arrives.",
        code: `async function loadUsers() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const users = await response.json();
    console.log(users);
  } catch (error) {
    console.error(error.message);
  }
}

loadUsers();`,
      },
    ],
    practice: [
      "Create a calculator using JavaScript functions.",
      "Write a program to check whether a number is even or odd.",
      "Store five student names in an array and display them.",
      "Build a button that changes a heading using DOM manipulation.",
      "Fetch sample user data from a public test API and display it.",
    ],
    interview: [
      [
        "What is JavaScript?",
        "JavaScript is a programming language used to add interactivity and application logic to websites.",
      ],
      [
        "What is the difference between let and const?",
        "Both are block-scoped. let allows reassignment; const does not allow reassignment of the binding.",
      ],
      [
        "What is the DOM?",
        "The DOM is a programming interface representing a document as a tree of objects that scripts can read and modify.",
      ],
      [
        "What is a Promise?",
        "A Promise represents the eventual success or failure of an asynchronous operation.",
      ],
      [
        "What is the difference between == and ===?",
        "== allows type conversion during comparison, while === compares without that conversion.",
      ],
    ],
  },
  {
    id: 5,
    title: "Git and GitHub",
    description:
      "Learn version control, repositories, commits, branches, collaboration, pull requests and conflict resolution.",
    level: "Beginner",
    topics: [
      "Version Control",
      "Git Introduction",
      "Git Setup",
      "Repository",
      "Add & Commit",
      "Branches",
      "Merge",
      "GitHub",
      "Pull Requests",
      "Merge Conflicts",
    ],
    sections: [
      {
        title: "1. What is Version Control?",
        paragraphs: [
          "Version control is a system for tracking changes made to files over time. It helps developers understand what changed, when it changed and who made the change.",
          "Without version control, developers may create many copies of the same project and lose track of the latest version. Version control keeps project history organised.",
          "Git is a distributed version control system. Each developer can have a local copy of the repository and its history.",
        ],
        example:
          "Imagine you are building a website with two classmates. One person works on the login page and another works on the dashboard. Git helps combine their work and track changes.",
      },
      {
        title: "2. Git vs GitHub",
        paragraphs: [
          "Git is the tool that tracks changes in your project. It works locally on your computer and manages commits, branches and merges.",
          "GitHub is an online platform for hosting Git repositories. It adds collaboration features such as pull requests, issues, code reviews and project discussions.",
          "Git can be used without GitHub. GitHub uses Git to manage repository history and makes collaboration easier.",
        ],
        comparison: [
          ["Git", "GitHub"],
          [
            "Version control software.",
            "Online code hosting and collaboration platform.",
          ],
          [
            "Runs locally or on a server.",
            "Accessed through the web and supported tools.",
          ],
          [
            "Tracks commits and branches.",
            "Hosts repositories and supports pull requests.",
          ],
        ],
        example:
          "You use Git commands in VS Code's terminal to commit changes. You push those commits to GitHub so your teammate can access them.",
      },
      {
        title: "3. Repository, Staging and Commits",
        paragraphs: [
          "A repository, or repo, is a project folder tracked by Git. It contains the current files and the project's commit history.",
          "The staging area lets you choose which changes will be included in the next commit. git add moves selected changes into this area.",
          "A commit is a saved snapshot of staged changes. A useful commit message explains what was changed.",
          "The working directory contains the files you are currently editing. Git status shows which files are modified, staged or untracked.",
        ],
        code: `git init
git status
git add .
git commit -m "Create initial project"

git log --oneline`,
        example:
          "After completing a login form, you can stage the related files and create a commit called 'Add login form'.",
      },
      {
        title: "4. Working with GitHub and Remote Repositories",
        paragraphs: [
          "A remote is a reference to a repository hosted somewhere else, such as GitHub. The common remote name is origin.",
          "git push sends local commits to a remote repository. git pull fetches remote changes and integrates them into the current branch. git fetch downloads remote information without automatically merging it into your current branch.",
          "Cloning creates a local copy of an existing remote repository. It is commonly used when joining an existing project.",
        ],
        code: `# Clone an existing project
git clone https://github.com/user/project.git

# Connect an existing local project
git remote add origin https://github.com/user/project.git

# Push the main branch
git push -u origin main

# Get and integrate remote changes
git pull origin main`,
        example:
          "When you upload your VS Code project to GitHub for the first time, you create or connect a remote repository and push your local commits.",
      },
      {
        title: "5. Branches, Merging and Pull Requests",
        paragraphs: [
          "A branch is an independent line of development. It lets developers work on a feature without directly changing the main branch.",
          "A feature branch can be created for a task such as adding a contact form. When the work is ready, it can be merged into the main branch.",
          "A pull request is a GitHub collaboration feature used to propose changes from one branch into another. Team members can review the code, leave comments and request improvements before merging.",
          "A merge conflict happens when Git cannot automatically combine changes, often because different branches changed the same part of a file.",
        ],
        code: `# Create and switch to a new branch
git switch -c feature/contact-form

# See available branches
git branch

# Stage and commit your work
git add .
git commit -m "Add contact form"

# Switch to main and merge
git switch main
git merge feature/contact-form`,
        example:
          "A teammate creates a feature branch for the dashboard. They push it to GitHub and open a pull request. You review it and merge it after approving the changes.",
      },
      {
        title: "6. Resolving Merge Conflicts",
        paragraphs: [
          "Git inserts conflict markers into a file when it cannot decide which version should be kept. The developer must inspect the conflicting changes and choose the correct final content.",
          "The markers include HEAD, a separator and the incoming branch name. These markers are not valid application code and must be removed after resolving the conflict.",
          "After editing the file, stage the resolved version and complete the merge commit if Git requires one. Test the application to make sure the combined code works.",
        ],
        code: `<<<<<<< HEAD
<h1>Welcome</h1>
=======
<h1>Welcome to our website</h1>
>>>>>>> feature/home

# Edit the file to keep the intended final version,
# remove conflict markers, then:
git add .
git commit -m "Resolve merge conflict"`,
        example:
          "If two developers edit the same heading differently, Git may ask you to choose one version or combine both versions manually.",
      },
    ],
    practice: [
      "Create a local Git repository for your HTML project.",
      "Make three commits with meaningful messages.",
      "Create a GitHub repository and push your project.",
      "Create a feature branch and merge it into main.",
      "Work with a classmate to create and review a pull request.",
    ],
    interview: [
      [
        "What is Git?",
        "Git is a distributed version control system used to track changes in source code.",
      ],
      [
        "What is GitHub?",
        "GitHub is an online platform for hosting Git repositories and collaborating on code.",
      ],
      [
        "What is a commit?",
        "A commit is a recorded snapshot of staged changes.",
      ],
      ["What is a branch?", "A branch is an independent line of development."],
      [
        "What is a pull request?",
        "A pull request proposes changes from one branch into another for review and integration.",
      ],
    ],
  },
  {
    id: 6,
    title: "React.js",
    description:
      "Build modern user interfaces using components, props, state, hooks, events, routing and API integration.",
    level: "Intermediate",
    topics: [
      "React Introduction",
      "Components",
      "JSX",
      "Props",
      "State",
      "Events",
      "Hooks",
      "useEffect",
      "React Router",
      "API Integration",
    ],
    sections: [
      {
        title: "1. What is React.js?",
        paragraphs: [
          "React is a JavaScript library for building user interfaces. It helps developers create applications using reusable components.",
          "A component is a reusable part of the interface, such as a navbar, product card, login form or footer. Components help divide a large interface into smaller manageable pieces.",
          "React updates the user interface when relevant data changes. This makes it useful for interactive applications such as dashboards, shopping websites and social platforms.",
          "React is a library rather than a complete full-stack framework. Routing and other application features are commonly added through additional libraries.",
        ],
        example:
          "An e-commerce website can have reusable ProductCard components. Each card receives different product information but uses the same layout.",
      },
      {
        title: "2. Components and JSX",
        paragraphs: [
          "React components are usually JavaScript functions that return JSX. A component name should begin with a capital letter.",
          "JSX is a syntax extension that lets developers write HTML-like markup inside JavaScript. JSX is transformed into JavaScript instructions that React can use.",
          "A component must return one parent element. A fragment can group multiple elements without adding an extra DOM node.",
          "JavaScript expressions can be inserted inside JSX using curly braces. Use className instead of class when assigning CSS classes.",
        ],
        code: `function Welcome() {
  const student = "Ayesha";

  return (
    <section className="welcome">
      <h1>Welcome, {student}!</h1>
      <p>Start learning React.</p>
    </section>
  );
}

export default Welcome;`,
        example:
          "A website can be divided into Header, Navbar, Home, About, Contact and Footer components.",
      },
      {
        title: "3. Props and State",
        paragraphs: [
          "Props are inputs passed from a parent component to a child component. They allow a component to display different information while keeping the same structure.",
          "Props are read-only from the receiving component's perspective. A child should not directly change its props.",
          "State is data managed by a component. When state changes through its setter function, React schedules an update so the interface can reflect the new value.",
          "Use props for information supplied by a parent. Use state for information that changes as the user interacts with the component.",
        ],
        code: `function StudentCard({ name, course }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{course}</p>
    </div>
  );
}

export default function App() {
  return (
    <StudentCard
      name="Ayesha"
      course="MERN Stack"
    />
  );
}`,
        example:
          "A product card receives the product name and price through props. A quantity selector inside the card may use state because the user can change it.",
      },
      {
        title: "4. Events, Lists and Conditional Rendering",
        paragraphs: [
          "React handles user interactions through event props such as onClick, onChange and onSubmit. Event handler functions are passed to these props.",
          "Lists can be displayed using JavaScript map. Each rendered item should have a stable key so React can identify items between updates.",
          "Conditional rendering displays different UI depending on a condition. Developers can use if statements, ternary expressions or logical AND inside JSX.",
          "Avoid using an array index as a key when list items can be reordered, inserted or deleted. A stable unique identifier is usually better.",
        ],
        code: `const courses = ["HTML", "CSS", "JavaScript"];

function CourseList() {
  return (
    <ul>
      {courses.map((course) => (
        <li key={course}>{course}</li>
      ))}
    </ul>
  );
}`,
        example:
          "A dashboard may display 'Please log in' when the user is not authenticated and show the account page after successful login.",
      },
      {
        title: "5. React Hooks: useState and useEffect",
        paragraphs: [
          "Hooks are functions that let function components use React features. Hooks must be called at the top level of a React component or a custom hook, not inside loops or conditions.",
          "useState adds state to a component. It returns the current state value and a setter function.",
          "useEffect synchronises a component with external systems, such as a network request, browser event subscription or timer. It can return a cleanup function to remove subscriptions or other resources.",
          "The dependency array controls when an effect is re-run. An empty array means the effect does not re-run because of changing props or state, while omitted dependencies cause it to run after every render. Dependencies should reflect the reactive values used by the effect.",
        ],
        code: `import { useEffect, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`Count: \${count}\`;
  }, [count]);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}`,
        example:
          "A weather component can use useEffect to request weather information when the selected city changes.",
      },
      {
        title: "6. API Integration and React Router",
        paragraphs: [
          "A React application often needs data from a backend API. It can request data using fetch or a library such as Axios.",
          "A component commonly tracks loading, success and error states so the user receives feedback while data is being requested.",
          "React Router is a popular library for handling navigation between pages in a React application. Routes connect URL paths to components.",
          "A single-page application can change the displayed page without a full browser reload, while the URL still represents the current location.",
        ],
        code: `import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getUsers() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        if (!response.ok) throw new Error("Failed");

        setUsers(await response.json());
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    getUsers();
  }, []);

  if (loading) return <p>Loading...</p>;

  return users.map(user => (
    <p key={user.id}>{user.name}</p>
  ));
}`,
        example:
          "A student portal can use routes such as /login, /dashboard, /courses and /profile to display different application screens.",
      },
    ],
    practice: [
      "Create a React app using Vite.",
      "Build Header, Navbar and Footer components.",
      "Pass student details to a StudentCard using props.",
      "Create a counter using useState.",
      "Fetch sample API data and display it in a list.",
      "Create multiple pages using React Router.",
    ],
    interview: [
      [
        "What is React?",
        "React is a JavaScript library used to build component-based user interfaces.",
      ],
      [
        "What is JSX?",
        "JSX is a syntax extension that lets developers write HTML-like markup in JavaScript.",
      ],
      [
        "What are props?",
        "Props are read-only inputs passed from parent components to child components.",
      ],
      [
        "What is state?",
        "State is component-managed data that can change over time and trigger UI updates.",
      ],
      [
        "What is useEffect?",
        "useEffect synchronises a component with external systems and supports cleanup when needed.",
      ],
    ],
  },
  {
    id: 7,
    title: "Backend Development",
    description:
      "Understand servers, Node.js, Express.js, REST APIs, authentication, middleware and backend security.",
    level: "Intermediate",
    topics: [
      "Backend Introduction",
      "Node.js",
      "NPM",
      "Express.js",
      "REST APIs",
      "HTTP Methods",
      "Middleware",
      "Authentication",
      "JWT",
      "Error Handling",
    ],
    sections: [
      {
        title: "1. What is Backend Development?",
        paragraphs: [
          "Backend development focuses on the server-side part of an application. It receives requests from clients, applies business rules, communicates with databases and sends responses.",
          "The backend can handle user registration, login, payments, product management, file uploads, permissions and many other operations.",
          "A backend is not normally visible to users in the same way as the frontend, but it is essential for applications that need data storage or server-side processing.",
        ],
        example:
          "When a user submits a login form, the backend receives the submitted information, validates it, checks the stored account and returns an appropriate response.",
      },
      {
        title: "2. Node.js and NPM",
        paragraphs: [
          "Node.js is a JavaScript runtime that allows JavaScript code to run outside a web browser. It is commonly used to build servers, APIs and command-line tools.",
          "Node.js uses an event-driven, non-blocking I/O model that is useful for handling many operations that wait for external resources, such as database or network responses.",
          "NPM is the package manager commonly used with Node.js. It helps install and manage third-party packages and project scripts.",
          "package.json stores project metadata, scripts and dependency information. node_modules contains installed packages and is generally not committed to Git.",
        ],
        code: `// app.js
console.log("Node.js is running");

// Terminal commands:
node app.js
npm init -y
npm install express`,
        example:
          "You can use Node.js to create the server for a student management system and NPM to install Express and database libraries.",
      },
      {
        title: "3. Express.js and Creating a Server",
        paragraphs: [
          "Express.js is a web framework for Node.js. It provides tools for defining routes, handling requests and responses, using middleware and organising server code.",
          "A route defines how the server responds to a particular HTTP method and URL path. For example, GET /users may return a list of users.",
          "The request object contains information about the incoming request. The response object provides methods for sending data and status codes back to the client.",
          "A server must listen on a port to accept incoming connections.",
        ],
        code: `const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.get("/api/users", (req, res) => {
  res.json([{ name: "Ayesha" }]);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});`,
        example:
          "A React frontend can request /api/users from the Express server to retrieve student information.",
      },
      {
        title: "4. REST APIs and HTTP Methods",
        paragraphs: [
          "An API is an interface that allows different software systems to communicate. A web API commonly allows a frontend to request or update server data.",
          "REST is an architectural style for designing networked APIs around resources. A REST-style API often uses resource URLs and standard HTTP methods.",
          "GET retrieves data. POST usually creates a resource or submits data for processing. PUT generally replaces a resource, PATCH partially updates it, and DELETE removes a resource.",
          "HTTP status codes describe the result of a request. For example, 200 means success, 201 means created, 400 means bad request, 401 means unauthenticated, 403 means forbidden, 404 means not found and 500 means an internal server error.",
        ],
        comparison: [
          ["Method", "Common purpose"],
          ["GET", "Retrieve a resource"],
          ["POST", "Create or submit data"],
          ["PUT", "Replace a resource"],
          ["PATCH", "Partially update a resource"],
          ["DELETE", "Delete a resource"],
        ],
        example:
          "A student API might provide GET /students to list students, POST /students to create one and DELETE /students/10 to delete the student with ID 10.",
      },
      {
        title: "5. Middleware and Request Handling",
        paragraphs: [
          "Middleware is a function that runs during the request-response process. It can inspect or modify the request, perform checks, log activity or pass control to the next middleware.",
          "Express middleware commonly receives req, res and next. Calling next() passes control to the next middleware or route handler. Sending a response ends the request cycle.",
          "Built-in middleware such as express.json() parses incoming JSON request bodies. Third-party middleware can provide features such as logging, security headers and cookie parsing.",
          "Middleware order matters. For example, JSON parsing middleware should normally be registered before routes that need to read req.body.",
        ],
        code: `const express = require("express");
const app = express();

app.use(express.json());

function logger(req, res, next) {
  console.log(req.method, req.url);
  next();
}

app.use(logger);

app.post("/api/students", (req, res) => {
  res.status(201).json({
    message: "Student received",
    student: req.body
  });
});`,
        example:
          "A protected dashboard route can use authentication middleware to check whether the incoming request belongs to a logged-in user.",
      },
      {
        title: "6. Authentication, JWT and Security",
        paragraphs: [
          "Authentication verifies who a user is. Authorization determines what an authenticated user is allowed to do.",
          "Passwords should never be stored as plain text. A password-hashing library such as bcrypt can create a password hash that can later be checked during login.",
          "JSON Web Tokens (JWTs) are a format for representing claims that can be digitally signed. A server can issue a token after successful login and verify it on later requests.",
          "Tokens and secrets must be handled carefully. Use HTTPS, protect signing secrets, validate incoming data, apply appropriate access controls and avoid exposing sensitive information in responses or logs.",
          "For browser applications, secure cookie settings such as HttpOnly, Secure and an appropriate SameSite policy can help reduce certain risks. Cookie-based authentication also needs protection against cross-site request forgery where applicable.",
        ],
        code: `// Example only: password hashing
const bcrypt = require("bcrypt");

async function hashPassword(password) {
  const saltRounds = 10;
  return bcrypt.hash(password, saltRounds);
}

async function verifyPassword(password, hash) {
  return bcrypt.compare(password, hash);
}`,
        example:
          "A normal user may view their own profile, while an administrator may also manage users. Authentication checks identity; authorization checks the role and permissions.",
      },
    ],
    practice: [
      "Create a Node.js project using npm init.",
      "Install Express and create a server.",
      "Create GET and POST API routes.",
      "Build a student CRUD API.",
      "Create middleware that logs request method and URL.",
      "Practise password hashing using bcrypt in a demo project.",
    ],
    interview: [
      [
        "What is Node.js?",
        "Node.js is a JavaScript runtime that runs JavaScript outside the browser.",
      ],
      [
        "What is Express.js?",
        "Express is a Node.js web framework for building routes, APIs and server applications.",
      ],
      [
        "What is an API?",
        "An API defines how software systems communicate with one another.",
      ],
      [
        "What is middleware?",
        "Middleware is a function that runs during the request-response cycle and can process requests or responses.",
      ],
      [
        "What is the difference between authentication and authorization?",
        "Authentication verifies identity; authorization determines permitted actions.",
      ],
    ],
  },
  {
    id: 8,
    title: "Database Management",
    description:
      "Learn how applications store, organise, retrieve and update information using SQL and MongoDB.",
    level: "Beginner to Intermediate",
    topics: [
      "Database Introduction",
      "SQL vs NoSQL",
      "MongoDB",
      "Collections & Documents",
      "CRUD Operations",
      "Mongoose",
      "Relationships",
      "Indexes",
    ],
    sections: [
      {
        title: "1. What is a Database?",
        paragraphs: [
          "A database is an organised system for storing and managing information. Applications use databases so data can be saved and retrieved even after a user closes the browser or the server restarts.",
          "A database management system (DBMS) is software that helps create, query, update and manage databases.",
          "Examples of stored data include student records, user accounts, product details, orders, payments and messages.",
          "A database is different from a normal variable in a program. Variables usually exist during program execution, while databases are designed to persist data.",
        ],
        example:
          "A school management application can store student names, roll numbers, class details, attendance and marks in a database.",
      },
      {
        title: "2. SQL vs NoSQL",
        paragraphs: [
          "Relational databases organise data into tables containing rows and columns. They commonly use SQL, which stands for Structured Query Language.",
          "Examples of relational database systems include MySQL, PostgreSQL and SQL Server. Relationships between tables can be represented using keys.",
          "NoSQL is a broad category of database systems that use data models other than the traditional relational table model. MongoDB is a document-oriented NoSQL database.",
          "Relational databases are useful when structured relationships and transactions are important. Document databases can be useful when application data naturally fits flexible documents. The right choice depends on the application's requirements.",
        ],
        comparison: [
          ["SQL / Relational", "NoSQL / Document example"],
          [
            "Data is commonly stored in tables.",
            "Data can be stored in documents.",
          ],
          [
            "Schema is generally defined in advance.",
            "Document structures can be more flexible.",
          ],
          ["Uses SQL queries.", "Uses database-specific query interfaces."],
          ["Example: MySQL, PostgreSQL.", "Example: MongoDB."],
        ],
        example:
          "A banking system may use a relational database for strongly structured financial records. A content application may use MongoDB documents for flexible article data.",
      },
      {
        title: "3. MongoDB: Collections and Documents",
        paragraphs: [
          "MongoDB is a NoSQL document database. It stores records as BSON documents, a binary representation of JSON-like data.",
          "A database contains collections. A collection contains documents. A document contains fields and values, which can include strings, numbers, arrays, nested documents and other supported data types.",
          "MongoDB documents commonly have an _id field that uniquely identifies a document within its collection.",
          "A flexible document model does not mean data should be unplanned. Developers should still design consistent structures and validate important fields.",
        ],
        code: `{
  "_id": "example-id",
  "name": "Ayesha",
  "age": 21,
  "course": "MERN Stack",
  "skills": ["HTML", "CSS", "JavaScript"]
}`,
        example:
          "A students collection may contain one document for each student. Each document stores that student's name, age and course.",
      },
      {
        title: "4. CRUD Operations",
        paragraphs: [
          "CRUD stands for Create, Read, Update and Delete. These are the four basic operations used to manage stored records.",
          "Create adds a new document. Read finds and returns documents. Update changes existing fields or values. Delete removes documents.",
          "In MongoDB, common methods include insertOne, find, findOne, updateOne and deleteOne. The exact method depends on the operation and whether one or many documents are involved.",
          "Applications should validate data before storing it and should restrict who can update or delete records.",
        ],
        code: `// Create
db.students.insertOne({
  name: "Ayesha",
  age: 21
});

// Read
db.students.find();

// Update
db.students.updateOne(
  { name: "Ayesha" },
  { $set: { age: 22 } }
);

// Delete
db.students.deleteOne({
  name: "Ayesha"
});`,
        example:
          "In a student portal, registering a new student is Create, viewing the student list is Read, editing a phone number is Update and removing an old record is Delete.",
      },
      {
        title: "5. Connecting MongoDB with Node.js using Mongoose",
        paragraphs: [
          "Mongoose is an Object Data Modeling (ODM) library commonly used with MongoDB and Node.js. It provides schemas, models, validation and convenient query methods.",
          "A schema defines the expected shape and rules for documents in a collection. A model provides an interface for creating, reading, updating and deleting documents.",
          "Database connection strings often contain credentials. Keep them in environment variables and never publish real passwords or secrets in a public repository.",
          "Connection failures should be handled clearly. An application should not pretend that database operations succeeded when the database is unavailable.",
        ],
        code: `const mongoose = require("mongoose");

mongoose.connect(process.env.DATABASE_URL)
  .then(() => console.log("MongoDB connected"))
  .catch(error => console.error(error));

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: Number,
  course: String
});

const Student = mongoose.model(
  "Student",
  studentSchema
);`,
        example:
          "When a user registers, the Express route can validate the submitted fields and create a Student document through the Mongoose model.",
      },
      {
        title: "6. Relationships and Indexes",
        paragraphs: [
          "Applications often need to connect related records. For example, one user may have many orders, and each order may belong to one user.",
          "MongoDB can represent relationships by embedding related data in a document or by storing references to documents in another collection. The choice depends on how the data is used and updated.",
          "An index is a data structure that helps a database find records more efficiently. Without a suitable index, a query may need to examine many documents.",
          "Indexes can improve read performance but require storage and can add work to write operations. Create indexes based on real query patterns rather than indexing every field.",
        ],
        example:
          "A shopping application might store a user's address inside the user document if it is simple and usually accessed with that user. Orders may be stored separately because they can grow over time.",
      },
    ],
    practice: [
      "Create a database named college and a students collection.",
      "Insert at least five student documents.",
      "Read all students and search for one student by name.",
      "Update a student's course and delete a test record.",
      "Connect MongoDB to an Express application using Mongoose.",
      "Create a schema with required fields and validation.",
    ],
    interview: [
      [
        "What is a database?",
        "A database is an organised system for storing, managing and retrieving information.",
      ],
      [
        "What is the difference between SQL and NoSQL?",
        "SQL databases commonly use relational tables; NoSQL databases use other data models such as documents.",
      ],
      [
        "What is MongoDB?",
        "MongoDB is a document-oriented NoSQL database that stores data as BSON documents.",
      ],
      [
        "What is Mongoose?",
        "Mongoose is an ODM library that provides schemas, models and validation for MongoDB applications.",
      ],
      ["What does CRUD stand for?", "Create, Read, Update and Delete."],
    ],
  },
  {
    id: 9,
    title: "Deployment and Projects",
    description:
      "Take your application from your computer to the Internet, configure environments and build portfolio-ready projects.",
    level: "Intermediate",
    topics: [
      "Deployment Introduction",
      "Build Process",
      "Environment Variables",
      "Frontend Hosting",
      "Backend Hosting",
      "GitHub",
      "Testing",
      "Portfolio Projects",
    ],
    sections: [
      {
        title: "1. What is Deployment?",
        paragraphs: [
          "Deployment is the process of making an application available in an environment where users can access it. During development, an application usually runs on a developer's computer. Deployment makes it accessible through a hosted server or platform.",
          "A deployed frontend may be hosted on a static hosting platform, while a backend API may run on a server or application hosting platform. A database may be hosted separately.",
          "A production application needs more than working code. It also needs correct configuration, secure secrets, error handling, performance checks and a reliable hosting setup.",
        ],
        example:
          "When you publish your portfolio website and share its public URL with a recruiter, you have deployed your project.",
      },
      {
        title: "2. Development vs Production",
        paragraphs: [
          "Development is the environment used while building and testing an application. It often includes debugging tools, local servers and test data.",
          "Production is the environment used by real users. It should be configured for security, reliability and performance.",
          "A development frontend may call a backend at localhost. A production frontend must call the deployed backend URL instead.",
          "Never assume that a project working on localhost will automatically work after deployment. Environment variables, database access, CORS settings, file paths and build commands may need configuration.",
        ],
        comparison: [
          ["Development", "Production"],
          ["Used while building and testing.", "Used by real users."],
          ["Often runs on localhost.", "Runs on hosted infrastructure."],
          [
            "Debugging is commonly enabled.",
            "Debug output and secrets must be handled carefully.",
          ],
          ["May use test data.", "Uses production configuration and data."],
        ],
        example:
          "Your React application may run at localhost:5173 and your Express API at localhost:5000 during development. After deployment, both have public hosting addresses.",
      },
      {
        title: "3. Build Process and Environment Variables",
        paragraphs: [
          "A build process prepares application files for deployment. For a Vite React project, npm run build creates production assets, commonly inside a dist folder.",
          "The hosting platform must know the correct project root, install command, build command and output directory.",
          "Environment variables provide configuration values without hardcoding them into source code. They can store API URLs, database connection strings and service credentials.",
          "Secrets such as database passwords and private API keys must never be placed in public frontend code. Frontend variables bundled into browser assets can be visible to users.",
        ],
        code: `# Common Vite commands
npm install
npm run dev
npm run build
npm run preview

# Example backend environment variables
PORT=5000
DATABASE_URL=your_database_connection
JWT_SECRET=your_private_secret`,
        example:
          "A React frontend may use a public API base URL. The Express backend may use a private DATABASE_URL that is configured through the hosting provider's environment settings.",
      },
      {
        title: "4. Deploying Frontend and Backend",
        paragraphs: [
          "Frontend hosting serves the built website files to users. A static hosting platform can serve HTML, CSS, JavaScript and image assets.",
          "Backend hosting runs the server application and exposes API endpoints. The backend must listen on the port provided by the hosting environment when one is supplied.",
          "A deployed frontend needs the correct backend API address. The backend may also need CORS configuration so that requests from the frontend's origin are accepted.",
          "A backend that connects to a database should use the correct production connection string and network permissions. Check deployment logs when startup or database connections fail.",
        ],
        code: `// Example Express server port configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});

// Example Vite frontend configuration:
// VITE_API_URL=https://your-api.example.com`,
        example:
          "A MERN application can host its React frontend on a static hosting service, its Node/Express backend on an application host and its MongoDB database through a managed database service.",
      },
      {
        title: "5. Testing, Debugging and Maintenance",
        paragraphs: [
          "Testing checks whether an application behaves as expected. Manual testing involves trying features as a user. Automated tests can repeatedly verify expected behaviour.",
          "Use browser developer tools to inspect console errors, network requests, HTML elements and CSS styles. Use server logs to investigate backend errors.",
          "After deployment, test important user journeys such as registration, login, data retrieval, form submission and logout.",
          "Maintenance includes fixing bugs, updating dependencies, monitoring availability, protecting data and improving performance.",
        ],
        example:
          "After deploying a login feature, test both correct and incorrect passwords, expired sessions, missing fields and access to protected pages.",
      },
      {
        title: "6. Final MERN Stack Projects",
        paragraphs: [
          "A portfolio project helps demonstrate that you can apply concepts to a real problem. A good project should solve a clear problem, have a usable interface and include a working backend where appropriate.",
          "Start with a small working version, then add features gradually. This is more effective than trying to build a large application before understanding its parts.",
          "Document your project with a README file. Explain what it does, which technologies it uses, how to run it and where it is deployed. Never include passwords, private keys or real user data in your public repository.",
        ],
        concepts: [
          {
            title: "Student Management System",
            description: "Add, view, update and delete student records.",
            extra: "React + Express + MongoDB",
          },
          {
            title: "Blog Application",
            description:
              "Create posts, edit articles and manage user accounts.",
            extra: "React + Node.js + MongoDB",
          },
          {
            title: "E-commerce Website",
            description: "Display products, manage carts and create orders.",
            extra: "MERN Stack",
          },
          {
            title: "Task Management App",
            description: "Create tasks, assign priorities and track progress.",
            extra: "React + REST API",
          },
        ],
        example:
          "For a final MERN project, build a student management system with registration, login, a dashboard, student CRUD operations and role-based access.",
      },
    ],
    practice: [
      "Build a production version of your React application.",
      "Deploy a frontend and connect it to a deployed backend.",
      "Configure environment variables on your hosting platform.",
      "Connect the backend to a hosted database.",
      "Test registration, login and CRUD operations after deployment.",
      "Create a GitHub README with setup instructions and project screenshots.",
    ],
    interview: [
      [
        "What is deployment?",
        "Deployment makes an application available in an environment where users can access it.",
      ],
      [
        "What is the difference between development and production?",
        "Development is used to build and test software; production is the live environment used by real users.",
      ],
      [
        "What is an environment variable?",
        "An environment variable stores configuration outside the source code, such as ports and secret connection strings.",
      ],
      [
        "Why should secrets not be placed in frontend code?",
        "Frontend code is delivered to users' browsers, so bundled values can be inspected.",
      ],
      [
        "What should you test after deployment?",
        "Test key user journeys, API requests, authentication, database operations, error handling and responsive behaviour.",
      ],
    ],
  },
];

export default modules;
