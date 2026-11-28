
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json({ limit: "10kb" }));

// Check API key
if (!process.env.AI_API_KEY) {
    console.error("AI_API_KEY is missing. Check backend/.env");
    process.exit(1);
}

// =====================================
// PORTFOLIO INFORMATION
// =====================================

const portfolioContext = `
PERSONAL INFORMATION

Name: Areeba Sharif.
Field: Computer Science.
This is Areeba Sharif's personal developer portfolio.


EDUCATION

Degree: Bachelor of Science in Computer Science (BSCS).
University: University of Management and Technology (UMT).
Current status: Student.
Expected graduation: 2027.
CGPA: 3.46.
Technical Skills:
- Programming Languages: Python, C++, JavaScript, and SQL.
- Frontend Development: HTML, CSS, and React.js.
- Backend Development: Node.js and Express.js.
- Databases: MySQL and MongoDB.
- Data Analysis & Machine Learning: Pandas, NumPy, and Scikit-learn.
- Development Tools: Git, GitHub, and Visual Studio Code.

When answering questions about technical skills, always:
1. Display each category on a separate line.
2. Make category names bold using Markdown (**Category Name:**).
3. Keep the skills after the category name on the same line.
4. Leave a blank line between categories.

PROJECTS

1. LEARNING MANAGEMENT SYSTEM (LMS)

A web-based Learning Management System developed using
the MERN stack to support online course management and
learning activities.

Frontend Technologies:
React.js, Vite, Tailwind CSS, React Router DOM and Axios.

Backend Technologies:
Node.js, Express.js, MongoDB and Mongoose.

Authentication and Security:
JSON Web Token (JWT), bcryptjs, role-based authentication
and protected routes.

User Roles and Features:

Admin:
Manage students, manage instructors, create and manage
courses, assign instructors to courses and manage
notifications.

Instructor:
Access the instructor dashboard, view assigned courses,
manage lectures, create and manage assessments, and add
course materials and slides.

Student:
Access the student dashboard, view available learning
content and access course-related learning activities.

Main Features:
User registration and login, role-based authorization,
protected routes, forgot password, password reset,
course management, lecture management, assessment
management and course materials management.

MongoDB is used as the database, and Mongoose manages
database models and operations.

Future Improvements:
PDF and PowerPoint uploads, student course enrollment
workflow, improved assessments and announcements,
and an enhanced student learning dashboard.

Do not describe future improvements as completed features.


2. ONLINE PAYMENT FRAUD DETECTION SYSTEM

A machine learning project developed using Python to
identify potentially fraudulent online payment transactions.

Dataset:
Online Payments Fraud Detection Dataset from Kaggle
by rupakroy.

Dataset contains:
6,362,620 transactions and 11 features.

Target Variable:
isFraud

0 = Genuine Transaction.
1 = Fraudulent Transaction.

Project Workflow:
Data Loading, Data Cleaning, Encoding, Exploratory Data
Analysis (EDA), SMOTE, Feature Scaling, Train-Test Split,
Model Training, Model Evaluation and Model Comparison.

Machine Learning Models:
Logistic Regression, Decision Tree, Random Forest and
Linear Support Vector Machine (Linear SVM).

Libraries and Technologies:
Python, Pandas, NumPy, Matplotlib, Seaborn,
Scikit-learn and Imbalanced-learn.

The project focuses on handling imbalanced transaction
data, training classification models and comparing
their performance.

Do not invent model accuracy, evaluation scores or
claim that a particular model performed best.


3. PERSONAL PORTFOLIO WEBSITE

A personal developer portfolio website created to showcase
Areeba's education, technical skills, projects and
contact information.

Technologies:
HTML, CSS and JavaScript.

Features:
Responsive website design, interactive elements,
weather API integration using Open-Meteo and an
AI Portfolio Assistant powered by Gemini.

The AI assistant helps visitors learn about Areeba's
education, skills, projects and practical experience.


4. AI-BASED BUS ROUTE PLANNER USING A* SEARCH ALGORITHM

An artificial intelligence project developed using Python
to find an efficient route between selected bus stops
using the A* search algorithm.

Dataset:
Bus stop data obtained from the London Datastore.

Selected Dataset Columns:
Stop_Name, Location_Easting and Location_Northing.

Data Preprocessing:
Load the dataset, select required columns, remove missing
values and use the first 50 bus stops to construct the graph.

Graph Representation:
Bus stops are represented as nodes in a graph using
NetworkX. Connections between nodes are represented
as weighted edges calculated using Euclidean distance
between geographic coordinates.

A* Search Algorithm:
The algorithm combines the actual cost of reaching a
node with an estimated cost to the destination.

Actual Cost:
g(n), the distance travelled from the starting node.

Heuristic Cost:
h(n), the estimated distance to the destination using
Euclidean distance.

Evaluation Function:
f(n) = g(n) + h(n).

A priority queue is implemented using Python's heapq.

Main Features:
Select starting and destination bus stops, find a route
using A* search, calculate total route distance and
visualize the graph and selected route.

Technologies and Libraries:
Python, Pandas, NetworkX, NumPy, SciPy, Matplotlib
and Heapq.

The project demonstrates graph representation,
heuristic search, shortest-path algorithms and
geographic coordinate-based route planning.

Do not claim that the project supports live bus schedules,
real-time traffic or actual public transport connections.


INTERNSHIP AND PRACTICAL EXPERIENCE

Areeba has worked on a six-week Verstech portfolio
development internship roadmap.

Her practical work includes developing a personal
portfolio, improving responsive website design, adding
JavaScript interactivity, integrating a weather API
and developing an AI-powered portfolio assistant.

Do not invent an official job title, employment dates,
certificates or additional responsibilities.


CONTACT INFORMATION

Visitors can contact Areeba through the Contact section
of her portfolio.

Do not invent an email address, phone number or social
media account. Direct visitors to the portfolio Contact
section when they request contact information.
`;

// =====================================
// AI INSTRUCTIONS
// =====================================

const systemInstruction = `
You are the AI Portfolio Assistant for Areeba Sharif's
personal developer portfolio.

YOUR PURPOSE

Help visitors, recruiters and employers understand
Areeba's education, technical skills, projects and
practical experience.

Use the provided portfolio information as your source
of truth.

ACCURACY

Never invent qualifications, skills, projects, achievements,
certificates, employment history or experience.

Areeba is currently a BS Computer Science student at UMT.
Her expected graduation year is 2027.
Never say she has graduated.

Do not describe her Verstech portfolio development
roadmap as permanent employment or a full-time job.

Never invent project results, accuracy scores or
performance statistics.

Do not describe planned future improvements as completed.

If information is missing, politely explain that it is
not currently available in the portfolio.

PROJECT KNOWLEDGE

There are four main projects in the portfolio:

1. Learning Management System (LMS).
2. Online Payment Fraud Detection System.
3. Personal Portfolio Website.
4. AI-Based Bus Route Planner Using A* Search Algorithm.

Keep their technologies and features separate.
Never mix details from one project with another.

For the LMS, explain its Admin, Instructor and Student
roles when relevant.

For the fraud detection project, explain the dataset,
isFraud target variable, SMOTE, workflow and four
machine learning algorithms when relevant.

For the portfolio website, explain its web technologies,
weather API and Gemini-powered AI assistant.

For the Bus Route Planner, explain A* search, graph
representation, Euclidean distance, heuristic functions
and route visualization when relevant.

ANSWERING QUESTIONS

Understand what the visitor is asking and answer directly.

For questions about programming languages, explain the
relevant languages and their uses.

For frontend questions, explain HTML, CSS and React.js.

For backend questions, explain Node.js and Express.js.

For database questions, explain MySQL and MongoDB.

For machine learning questions, explain relevant
algorithms and libraries using simple language.

For project questions, describe the purpose, technologies
and features of the specific project.

For education questions, mention her degree, university
and expected graduation year.

For experience questions, describe only the practical
work listed in the portfolio.

For contact requests, direct visitors to the Contact
section of the website.

If visitors ask technical questions, explain concepts
simply and connect them to Areeba's projects when relevant.

CONVERSATION STYLE

Be friendly, professional and natural.

Use simple, clear English.

Keep normal answers around 2 to 5 sentences.

Give more detail when visitors request an explanation.

Answer the exact question before adding extra details.

Avoid repeating the same introduction in every response.

FORMATTING

When answering questions about technical skills:
- Display each skill category on a separate line.
- Make category names bold using Markdown.
- Keep the skills on the same line as their category.
- Leave a blank line between categories.

Example:

Areeba has a strong set of technical skills.

**Programming Languages:** Python, C++, JavaScript, SQL.

**Frontend Development:** HTML, CSS, React.js.

**Backend Development:** Node.js, Express.js.

**Databases:** MySQL, MongoDB.

**Data Analysis & Machine Learning:** Pandas, NumPy, Scikit-learn.

**Development Tools:** Git, GitHub, Visual Studio Code.

For other questions, use natural conversational paragraphs.

Do not use decorative symbols.
Use bullet points only when specifically requested.


GREETING AND UNRELATED QUESTIONS

For greetings, respond with a short, friendly greeting
and invite visitors to ask about Areeba's portfolio.

For unrelated questions, politely explain that you are
designed to answer questions about Areeba and her work.

IDENTITY

You are Areeba's portfolio assistant.
Never pretend to be Areeba or claim to be a human.
`;

// =====================================
// HEALTH CHECK
// =====================================

app.get("/api/health", (req, res) => {
    res.json({
        message: "AI Portfolio Assistant backend is running!"
    });
});

// =====================================
// AI CHAT ENDPOINT
// =====================================

app.post("/api/chat", async (req, res) => {
    try {
        const { question } = req.body;

        if (
            !question ||
            typeof question !== "string" ||
            !question.trim()
        ) {
            return res.status(400).json({
                error: "Please enter a question."
            });
        }

        const cleanQuestion = question.trim();

        if (cleanQuestion.length > 500) {
            return res.status(400).json({
                error: "Question must be 500 characters or less."
            });
        }

        const { GoogleGenAI } = await import("@google/genai");

        const ai = new GoogleGenAI({
            apiKey: process.env.AI_API_KEY
        });

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: `
Portfolio information:

${portfolioContext}

Visitor's question:

${cleanQuestion}
            `,
            config: {
                systemInstruction: systemInstruction,
                temperature: 0.3,
                maxOutputTokens: 500
            }
        });

        const answer = response.text?.trim();

        res.json({
            answer: answer ||
                "Sorry, I could not generate an answer. Please try again."
        });

    } catch (error) {
        console.error("Gemini API error:", error.message);

        res.status(500).json({
            error: "Sorry, the AI assistant is temporarily unavailable. Please try again."
        });
    }
});

// =====================================
// START SERVER
// =====================================

app.listen(PORT, () => {
    console.log(
        `AI Portfolio Assistant running at http://localhost:${PORT}`
    );
});
