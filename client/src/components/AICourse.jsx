import { useState } from "react";
import { Link } from "react-router-dom";
import "./AICourse.css";

const lessons = [
  {
    title: "Introduction to Artificial Intelligence",
    description:
      "Understand AI, its history, types and real-world applications.",
    topics: [
      {
        heading: "What is Artificial Intelligence?",
        text: "Artificial Intelligence is a branch of computer science that focuses on building systems capable of performing tasks that usually require human intelligence, such as learning, reasoning, problem-solving and understanding language.",
      },
      {
        heading: "Applications of AI",
        text: "AI is used in virtual assistants, recommendation systems, healthcare, self-driving technology, fraud detection, chatbots and smart automation.",
      },
      {
        heading: "Types of AI",
        text: "Narrow AI performs specific tasks. Artificial General Intelligence (AGI) describes a hypothetical system with broad human-like intelligence. Artificial Superintelligence (ASI) is a hypothetical concept beyond human intelligence.",
      },
    ],
    code: `# A simple AI-style decision example

user_message = "hello"

if user_message.lower() == "hello":
    print("AI Assistant: Hello! How can I help?")
else:
    print("AI Assistant: I am learning to understand you.")`,
    output: `AI Assistant: Hello! How can I help?`,
    question: "What is Artificial Intelligence?",
  },
  {
    title: "AI vs Machine Learning vs Deep Learning",
    description:
      "Understand the relationship between AI, ML and Deep Learning.",
    topics: [
      {
        heading: "Artificial Intelligence",
        text: "AI is the broader field of creating intelligent systems.",
      },
      {
        heading: "Machine Learning",
        text: "Machine Learning is a subset of AI in which systems learn patterns from data and use them to make predictions or decisions.",
      },
      {
        heading: "Deep Learning",
        text: "Deep Learning is a subset of Machine Learning that uses multi-layered neural networks to learn complex patterns.",
      },
    ],
    code: `# Relationship between these fields

print("Artificial Intelligence")
print("    |")
print("    └── Machine Learning")
print("            |")
print("            └── Deep Learning")`,
    output: `Artificial Intelligence
    |
    └── Machine Learning
            |
            └── Deep Learning`,
    question: "What is the difference between AI, ML and Deep Learning?",
  },
  {
    title: "How AI Works",
    description:
      "Learn data collection, training, models, predictions and evaluation.",
    topics: [
      {
        heading: "AI Workflow",
        text: "A typical machine learning workflow includes collecting data, cleaning data, selecting features, training a model, testing its performance and using it to make predictions.",
      },
      {
        heading: "What is an AI Model?",
        text: "An AI model is a system that has learned patterns from data. It uses those learned patterns to produce predictions, classifications or generated outputs.",
      },
    ],
    code: `# Simplified AI workflow

steps = [
    "Collect Data",
    "Clean Data",
    "Train Model",
    "Test Model",
    "Make Prediction"
]

for step in steps:
    print(step)`,
    output: `Collect Data
Clean Data
Train Model
Test Model
Make Prediction`,
    question: "What is an AI model?",
  },
  {
    title: "Python for Artificial Intelligence",
    description:
      "Learn why Python is widely used in AI and explore useful libraries.",
    topics: [
      {
        heading: "Why Python?",
        text: "Python has readable syntax and a large ecosystem of libraries. It is widely used in AI, Machine Learning, Data Science and automation.",
      },
      {
        heading: "Important AI Libraries",
        text: "NumPy handles numerical operations, Pandas handles data analysis, Matplotlib creates visualizations, Scikit-learn supports traditional Machine Learning, and TensorFlow and PyTorch support Deep Learning.",
      },
    ],
    code: `# A simple Python calculation

numbers = [10, 20, 30, 40, 50]

average = sum(numbers) / len(numbers)

print("Average:", average)`,
    output: `Average: 30.0`,
    question: "Why is Python popular in AI development?",
  },
  {
    title: "Mathematics and Statistics for AI",
    description:
      "Understand the mathematical foundation behind AI and Machine Learning.",
    topics: [
      {
        heading: "Linear Algebra",
        text: "Vectors, matrices and matrix operations are important in Machine Learning and neural networks.",
      },
      {
        heading: "Statistics and Probability",
        text: "Mean, median, variance, probability and distributions help us understand data and uncertainty.",
      },
      {
        heading: "Calculus",
        text: "Derivatives and gradients are used in optimization methods such as gradient descent.",
      },
    ],
    code: `numbers = [10, 20, 30, 40, 50]

mean = sum(numbers) / len(numbers)

print("Mean:", mean)`,
    output: `Mean: 30.0`,
    question: "Why are mathematics and statistics important in AI?",
  },
  {
    title: "Introduction to Machine Learning",
    description: "Understand how machines learn from data.",
    topics: [
      {
        heading: "What is Machine Learning?",
        text: "Machine Learning allows computers to learn patterns from examples instead of requiring every rule to be manually programmed.",
      },
      {
        heading: "Three Main Types",
        text: "Supervised Learning uses labelled data. Unsupervised Learning finds patterns in unlabelled data. Reinforcement Learning learns through actions, feedback and rewards.",
      },
    ],
    code: `# Example: labelled training data

study_hours = [1, 2, 3, 4, 5]
exam_results = [40, 50, 60, 70, 80]

print("Training examples:", len(study_hours))
print("Target values:", exam_results)`,
    output: `Training examples: 5
Target values: [40, 50, 60, 70, 80]`,
    question: "What are the three main types of Machine Learning?",
  },
  {
    title: "Data Preprocessing and Analysis",
    description: "Learn how to prepare data before training an AI model.",
    topics: [
      {
        heading: "Why Data Cleaning?",
        text: "Real-world data can contain missing values, duplicate records, inconsistent formats and incorrect entries. Data preprocessing helps improve data quality.",
      },
      {
        heading: "Important Steps",
        text: "Data cleaning, handling missing values, encoding categorical data, feature scaling and splitting data into training and testing sets.",
      },
      {
        heading: "Tools",
        text: "Pandas and NumPy are commonly used to prepare and analyze datasets.",
      },
    ],
    code: `import pandas as pd

data = {
    "Name": ["Ali", "Sara", "John"],
    "Marks": [80, 90, 70]
}

df = pd.DataFrame(data)

print(df)
print("Average:", df["Marks"].mean())`,
    output: `   Name  Marks
0   Ali     80
1  Sara     90
2  John     70

Average: 80.0`,
    question: "What is data preprocessing?",
  },
  {
    title: "Supervised Learning Algorithms",
    description:
      "Explore regression, classification and popular ML algorithms.",
    topics: [
      {
        heading: "Regression",
        text: "Regression predicts continuous numerical values, such as house prices or temperature.",
      },
      {
        heading: "Classification",
        text: "Classification predicts categories, such as spam or not spam, or whether a transaction is fraudulent.",
      },
      {
        heading: "Popular Algorithms",
        text: "Linear Regression, Logistic Regression, Decision Trees, Random Forest, K-Nearest Neighbors and Support Vector Machines.",
      },
    ],
    code: `from sklearn.linear_model import LinearRegression

model = LinearRegression()

X = [[1], [2], [3], [4]]
y = [10, 20, 30, 40]

model.fit(X, y)

prediction = model.predict([[5]])

print(prediction)`,
    output: `[50.]`,
    question: "What is the difference between regression and classification?",
  },
  {
    title: "Unsupervised Learning",
    description:
      "Discover clustering, association and dimensionality reduction.",
    topics: [
      {
        heading: "What is Unsupervised Learning?",
        text: "Unsupervised Learning works with unlabelled data. The model tries to identify hidden structures and patterns.",
      },
      {
        heading: "Clustering",
        text: "Clustering groups similar data points together. K-Means is a popular clustering algorithm.",
      },
      {
        heading: "Applications",
        text: "Customer segmentation, grouping news articles and discovering patterns in user behaviour.",
      },
    ],
    code: `from sklearn.cluster import KMeans

data = [[1], [2], [3], [10], [11], [12]]

model = KMeans(n_clusters=2, random_state=42, n_init=10)
model.fit(data)

print(model.labels_)`,
    output: `Cluster labels (may vary by environment)`,
    question: "What is clustering in Machine Learning?",
  },
  {
    title: "Model Training and Evaluation",
    description:
      "Understand training, testing, overfitting and model performance.",
    topics: [
      {
        heading: "Training and Testing",
        text: "Training data helps a model learn patterns. Testing data evaluates how well it performs on unseen examples.",
      },
      {
        heading: "Evaluation Metrics",
        text: "Accuracy, precision, recall and F1-score are commonly used for classification. MAE, MSE and RMSE are used for regression.",
      },
      {
        heading: "Overfitting and Underfitting",
        text: "Overfitting occurs when a model learns training data too closely and performs poorly on new data. Underfitting occurs when a model fails to learn important patterns.",
      },
    ],
    code: `from sklearn.metrics import accuracy_score

actual = [1, 0, 1, 1, 0]
predicted = [1, 0, 1, 0, 0]

accuracy = accuracy_score(actual, predicted)

print("Accuracy:", accuracy)`,
    output: `Accuracy: 0.8`,
    question: "What is overfitting in Machine Learning?",
  },
  {
    title: "Deep Learning and Neural Networks",
    description:
      "Understand neurons, layers, activation functions and neural networks.",
    topics: [
      {
        heading: "What is Deep Learning?",
        text: "Deep Learning uses neural networks with multiple layers to learn complex patterns from large amounts of data.",
      },
      {
        heading: "Neural Network Structure",
        text: "A basic neural network contains an input layer, one or more hidden layers and an output layer.",
      },
      {
        heading: "Activation Functions",
        text: "ReLU, sigmoid and softmax are common activation functions. They help neural networks learn non-linear patterns.",
      },
    ],
    code: `# Conceptual neural network structure

layers = [
    "Input Layer",
    "Hidden Layer 1",
    "Hidden Layer 2",
    "Output Layer"
]

for layer in layers:
    print(layer)`,
    output: `Input Layer
Hidden Layer 1
Hidden Layer 2
Output Layer`,
    question: "What is a neural network?",
  },
  {
    title: "Natural Language Processing (NLP)",
    description: "Learn how computers process and understand human language.",
    topics: [
      {
        heading: "What is NLP?",
        text: "Natural Language Processing is a field of AI that helps computers work with human language, including text and speech.",
      },
      {
        heading: "Common NLP Tasks",
        text: "Text classification, sentiment analysis, language translation, named entity recognition and text summarization.",
      },
      {
        heading: "Applications",
        text: "Chatbots, voice assistants, spam detection and language translation tools.",
      },
    ],
    code: `text = "Artificial Intelligence is amazing"

words = text.lower().split()

print(words)
print("Word count:", len(words))`,
    output: `['artificial', 'intelligence', 'is', 'amazing']
Word count: 4`,
    question: "What is Natural Language Processing?",
  },
  {
    title: "Generative AI and Large Language Models",
    description:
      "Explore ChatGPT, LLMs, tokens, prompts and AI-generated content.",
    topics: [
      {
        heading: "What is Generative AI?",
        text: "Generative AI creates new content such as text, images, audio, video and code based on patterns learned during training.",
      },
      {
        heading: "What is an LLM?",
        text: "A Large Language Model is a type of AI model trained on large amounts of text to understand and generate language.",
      },
      {
        heading: "Important Concepts",
        text: "Tokens are units of text processed by language models. Prompts provide instructions or context. Model responses can be useful but may sometimes contain incorrect information.",
      },
    ],
    code: `# Example prompt for an AI assistant

prompt = """
Explain Artificial Intelligence
in simple words with 3 examples.
"""

print(prompt)`,
    output: `Explain Artificial Intelligence
in simple words with 3 examples.`,
    question: "What is a Large Language Model?",
  },
  {
    title: "Prompt Engineering, AI APIs and RAG",
    description:
      "Learn how to communicate with AI models and connect them to applications.",
    topics: [
      {
        heading: "Prompt Engineering",
        text: "Prompt engineering means designing clear instructions and providing useful context so an AI model can produce more relevant responses.",
      },
      {
        heading: "AI APIs",
        text: "An API allows your application to communicate with an AI service. Python or JavaScript can send requests and receive model responses.",
      },
      {
        heading: "What is RAG?",
        text: "Retrieval-Augmented Generation (RAG) retrieves relevant information from external documents or databases and provides it as context to a language model.",
      },
    ],
    code: `# Conceptual RAG workflow

steps = [
    "User asks a question",
    "Search relevant documents",
    "Retrieve useful information",
    "Send context to AI model",
    "Generate an answer"
]

for step in steps:
    print(step)`,
    output: `User asks a question
Search relevant documents
Retrieve useful information
Send context to AI model
Generate an answer`,
    question: "What is RAG and why is it useful?",
  },
  {
    title: "AI Agents, Ethics and Real-World Projects",
    description:
      "Explore AI agents, responsible AI and practical application development.",
    topics: [
      {
        heading: "What is an AI Agent?",
        text: "An AI agent is a system that can use a model, tools and context to work towards a goal. Some agents can plan steps and interact with external tools under defined permissions.",
      },
      {
        heading: "Responsible AI",
        text: "AI systems should be developed with attention to privacy, fairness, security, transparency and human oversight.",
      },
      {
        heading: "Project Ideas",
        text: "Build a document question-answering chatbot, sentiment analysis tool, image classifier, AI study assistant or personal productivity assistant.",
      },
    ],
    code: `# A simple rule-based study assistant

question = "How can I learn AI?"

if "learn AI" in question.lower():
    print("Start with Python, mathematics and ML basics.")
else:
    print("Ask me another question!")`,
    output: `Start with Python, mathematics and ML basics.`,
    question: "What is an AI agent? How is it different from a chatbot?",
  },
];

function AICourse() {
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
    <div className="ai-page">
      <header className="ai-header">
        <Link to="/" className="ai-back">
          ← Back to Home
        </Link>
        <span className="ai-label">ARTIFICIAL INTELLIGENCE COURSE</span>
        <h1>Artificial Intelligence & Machine Learning</h1>
        <p>
          Understand how intelligent machines work, learn Machine Learning,
          explore Generative AI and build your own AI projects.
        </p>

        <div className="ai-stats">
          <span>15 Modules</span>
          <span>Beginner to Advanced</span>
          <span>Hands-on Examples</span>
        </div>
      </header>

      <div className="ai-layout">
        <aside className="ai-sidebar">
          <h3>Course Content</h3>

          <div className="ai-progress">
            <div className="ai-progress-text">
              <span>Your Progress</span>
              <strong>{progress}%</strong>
            </div>

            <div className="ai-progress-track">
              <div style={{ width: `${progress}%` }} />
            </div>

            <small>
              {completed.length} of {lessons.length} completed
            </small>
          </div>

          <nav>
            {lessons.map((lesson, index) => (
              <a href={`#ai-${index + 1}`} key={lesson.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {lesson.title}
                {completed.includes(index) && <b>✓</b>}
              </a>
            ))}
          </nav>
        </aside>

        <main className="ai-content">
          <section className="ai-intro">
            <h2>Welcome to Artificial Intelligence!</h2>
            <p>
              AI is changing how we learn, work, communicate and solve problems.
              In this course, you will understand the technology behind
              intelligent applications.
            </p>

            <img
              src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200"
              alt="Artificial intelligence technology illustration"
            />

            <h3>AI, Machine Learning and Deep Learning</h3>

            <div className="ai-diagram">
              <div className="ai-main-box">Artificial Intelligence</div>
              <span>↓</span>
              <div className="ai-middle-box">Machine Learning</div>
              <span>↓</span>
              <div className="ai-last-box">Deep Learning</div>
              <p>
                Deep Learning is a specialized area within Machine Learning,
                which itself is part of Artificial Intelligence.
              </p>
            </div>

            <h3>How a Machine Learning Model Works</h3>

            <div className="ai-flow">
              <div>Data Collection</div>
              <span>→</span>
              <div>Data Preparation</div>
              <span>→</span>
              <div>Model Training</div>
              <span>→</span>
              <div>Prediction</div>
            </div>
          </section>

          {lessons.map((lesson, index) => (
            <section
              className="ai-lesson"
              id={`ai-${index + 1}`}
              key={lesson.title}
            >
              <div className="ai-lesson-top">
                <span>MODULE {String(index + 1).padStart(2, "0")}</span>
                {completed.includes(index) && (
                  <span className="ai-done">Completed</span>
                )}
              </div>

              <h2>{lesson.title}</h2>
              <p className="ai-description">{lesson.description}</p>

              {lesson.topics.map((topic) => (
                <div className="ai-topic" key={topic.heading}>
                  <h3>{topic.heading}</h3>
                  <p>{topic.text}</p>
                </div>
              ))}

              <h3>Code Example</h3>
              <pre className="ai-code">
                <code>{lesson.code}</code>
              </pre>

              <h3>Expected Output</h3>
              <pre className="ai-output">
                <code>{lesson.output}</code>
              </pre>

              <div className="ai-interview">
                <strong>Interview Question</strong>
                <p>{lesson.question}</p>
              </div>

              <button
                className={
                  completed.includes(index)
                    ? "ai-complete completed"
                    : "ai-complete"
                }
                onClick={() => toggleComplete(index)}
              >
                {completed.includes(index) ? "✓ Completed" : "Mark as Complete"}
              </button>
            </section>
          ))}

          <section className="ai-finish">
            <h2>Congratulations!</h2>
            <p>
              You have completed the AI learning roadmap. Now apply your
              knowledge by building real-world AI projects.
            </p>
            <Link to="/#courses">Explore More Courses</Link>
          </section>
        </main>
      </div>
    </div>
  );
}

export default AICourse;
