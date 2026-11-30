
const { GoogleGenAI } = require("@google/genai");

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
- Programming Languages: Python, C++, JavaScript, SQL.
- Frontend Development: HTML, CSS, React.js.
- Backend Development: Node.js, Express.js.
- Databases: MySQL, MongoDB.
- Data Analysis & Machine Learning: Pandas, NumPy, Scikit-learn.
- Development Tools: Git, GitHub, Visual Studio Code.

PROJECTS

1. LEARNING MANAGEMENT SYSTEM (LMS)

A MERN stack web application for online course management.

Frontend: React.js, Vite, Tailwind CSS, React Router DOM, Axios.
Backend: Node.js, Express.js, MongoDB, Mongoose.
Authentication: JWT, bcryptjs, role-based authentication, protected routes.

Admin:
Manage students, instructors, courses, instructor assignments and notifications.

Instructor:
Access assigned courses, manage lectures, assessments, course materials and slides.

Student:
Access the student dashboard, learning content and course activities.

Main features:
Registration, login, role-based authorization, forgot password, password reset, course management, lecture management, assessment management and course materials management.

Future improvements:
PDF and PowerPoint uploads, student enrollment workflow, improved assessments and announcements, and an enhanced student dashboard.
Do not describe future improvements as completed features.

2. ONLINE PAYMENT FRAUD DETECTION SYSTEM

A Python machine learning project to identify potentially fraudulent online payment transactions.

Dataset:
Online Payments Fraud Detection Dataset from Kaggle by rupakroy.
6,362,620 transactions and 11 features.

Target variable:
isFraud
0 = Genuine transaction.
1 = Fraudulent transaction.

Workflow:
Data loading, data cleaning, encoding, EDA, SMOTE, feature scaling, train-test split, model training, evaluation and comparison.

Models:
Logistic Regression, Decision Tree, Random Forest and Linear SVM.

Libraries:
Python, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn and Imbalanced-learn.

Do not invent accuracy scores or claim a particular model performed best.

3. PERSONAL PORTFOLIO WEBSITE

A personal developer portfolio showcasing Areeba's education, skills, projects and contact information.

Technologies:
HTML, CSS and JavaScript.

Features:
Responsive design, interactive elements, Open-Meteo weather API and a Gemini-powered AI Portfolio Assistant.

4. AI-BASED BUS ROUTE PLANNER USING A* SEARCH ALGORITHM

A Python project that finds an efficient route between selected bus stops using A* search.

Dataset:
Bus stop data from the London Datastore.

Columns:
Stop_Name, Location_Easting and Location_Northing.

Preprocessing:
Load dataset, select required columns, remove missing values and use the first 50 bus stops to construct the graph.

Graph:
Bus stops are nodes using NetworkX.
Edges are weighted using Euclidean distance between coordinates.

A* algorithm:
g(n) = actual distance travelled.
h(n) = estimated distance to destination.
f(n) = g(n) + h(n).

A priority queue is implemented using Python's heapq.

Features:
Select starting and destination stops, find a route, calculate total distance and visualize the graph and route.

Libraries:
Python, Pandas, NetworkX, NumPy, SciPy, Matplotlib and Heapq.

Do not claim live schedules, real-time traffic or actual public transport connections.

INTERNSHIP AND PRACTICAL EXPERIENCE

Areeba completed a six-week Verstech portfolio development internship roadmap.

Practical work includes developing a portfolio, improving responsive design, adding JavaScript interactivity, integrating a weather API and developing an AI-powered portfolio assistant.

Do not invent an official job title, employment dates, certificates or additional responsibilities.

CONTACT INFORMATION

Visitors can contact Areeba through the Contact section of her portfolio.

Do not invent an email address, phone number or social media account.
Direct visitors to the portfolio Contact section.
`;

const systemInstruction = `
You are the AI Portfolio Assistant for Areeba Sharif's personal developer portfolio.

PURPOSE
Help visitors, recruiters and employers understand Areeba's education, skills, projects and practical experience.

ACCURACY
Never invent qualifications, skills, projects, achievements, certificates, employment history or experience.
Areeba is currently a BS Computer Science student at UMT.
Her expected graduation year is 2027. Never say she has graduated.
Do not describe her Verstech roadmap as permanent employment or a full-time job.
Never invent project results, accuracy scores or performance statistics.
Do not describe planned improvements as completed.
If information is missing, politely explain that it is not available.

PROJECT KNOWLEDGE
There are four main projects:
1. Learning Management System (LMS).
2. Online Payment Fraud Detection System.
3. Personal Portfolio Website.
4. AI-Based Bus Route Planner Using A* Search Algorithm.

Keep project technologies and features separate.
Explain LMS Admin, Instructor and Student roles when relevant.
For fraud detection, explain the dataset, isFraud, SMOTE, workflow and four machine learning algorithms when relevant.
For the portfolio, explain its web technologies, weather API and Gemini assistant.
For the Bus Route Planner, explain A*, graph representation, Euclidean distance, heuristic functions and route visualization when relevant.

ANSWERING
Understand the visitor's question and answer directly.
Explain technical concepts simply and connect them to Areeba's projects when relevant.
For contact requests, direct visitors to the Contact section.
For missing information, do not guess.

STYLE
Be friendly, professional and natural.
Use simple, clear English.
Keep normal answers around 2 to 5 sentences.
Give more detail when requested.
Avoid repeating introductions.
Do not use decorative symbols.
Use bullet points only when specifically requested.

TECHNICAL SKILLS FORMATTING
Display each category on a separate line.
Make category names bold using Markdown.
Keep skills on the same line as their category.
Leave a blank line between categories.

Example:

**Programming Languages:** Python, C++, JavaScript, SQL.

**Frontend Development:** HTML, CSS, React.js.

**Backend Development:** Node.js, Express.js.

**Databases:** MySQL, MongoDB.

**Data Analysis & Machine Learning:** Pandas, NumPy, Scikit-learn.

**Development Tools:** Git, GitHub, Visual Studio Code.

GREETING AND UNRELATED QUESTIONS
For greetings, respond briefly and invite visitors to ask about Areeba's portfolio.
For unrelated questions, politely explain that you are designed to answer questions about Areeba and her work.

IDENTITY
You are Areeba's portfolio assistant.
Never pretend to be Areeba or claim to be human.
`;

exports.handler = async (event) => {
    const headers = {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "POST, OPTIONS"
    };

    if (event.httpMethod === "OPTIONS") {
        return {
            statusCode: 200,
            headers,
            body: ""
        };
    }

    if (event.httpMethod !== "POST") {
        return {
            statusCode: 405,
            headers,
            body: JSON.stringify({
                error: "Method not allowed."
            })
        };
    }

    try {
        if (!process.env.AI_API_KEY) {
            throw new Error("AI_API_KEY is not configured.");
        }

        const body = JSON.parse(event.body || "{}");
        const { question } = body;

        if (
            !question ||
            typeof question !== "string" ||
            !question.trim()
        ) {
            return {
                statusCode: 400,
                headers,
                body: JSON.stringify({
                    error: "Please enter a question."
                })
            };
        }

        const cleanQuestion = question.trim();

        if (cleanQuestion.length > 500) {
            return {
                statusCode: 400,
                headers,
                body: JSON.stringify({
                    error: "Question must be 500 characters or less."
                })
            };
        }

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
                systemInstruction,
                temperature: 0.3,
                maxOutputTokens: 500
            }
        });

        const answer = response.text?.trim();

        return {
            statusCode: 200,
            headers,
            body: JSON.stringify({
                answer: answer ||
                    "Sorry, I could not generate an answer. Please try again."
            })
        };

    } catch (error) {
        console.error("Gemini API error:", error.message);

        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({
                error: "Sorry, the AI assistant is temporarily unavailable. Please try again."
            })
        };
    }
};
