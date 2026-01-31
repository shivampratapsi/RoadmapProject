// const express = require('express');
// const cors = require('cors');
// require('dotenv').config();
// const router = require('./routes/index')

// const connectDB = require('./models/db');
// const cookieParser = require('cookie-parser');

// const app = express();

// app.use(cors({
//     origin: process.env.FRONTEND_URL,
//     credentials: true
// }));

// app.use(express.json());
// app.use(cookieParser());

// const PORT = process.env.PORT || 3004;

// app.get('/', (req, res) => {
//     res.json({
//         message: "Server running at " + PORT
//     });
// });

// app.use('/api',router);




// connectDB().then(() => {
//     app.listen(PORT, () => {
//         console.log("Server running at " + PORT);
//     });
// }).catch((error) => {
//     console.error("Failed to connect to the database:", error);
// });

const express = require('express');
const cors = require('cors');
require('dotenv').config();
const router = require('./routes/index');
const connectDB = require('./models/db');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const { GoogleGenerativeAI } = require("@google/generative-ai");

// const { GoogleGenAI } = require("@google/genai");
const path = require('path');

// Verify API key is loaded
if (!process.env.GEMINI_AI_API_KEY) {
    console.error("ERROR: GEMINI_AI_API_KEY is not set in .env file");
    process.exit(1);
}

const app = express();


// const genAI = new GoogleGenerativeAI(process.env.GEMINI_AI_API_KEY); 

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(cors({
    
    origin: process.env.FRONTEND_URL,
  credentials: true,
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json());
app.use(cookieParser());

const PORT = process.env.PORT || 3004;

/* AI  */

const genAI = new GoogleGenerativeAI(process.env.GEMINI_AI_API_KEY);

async function run(name,age,level,days,language) {

    const model = genAI.getGenerativeModel({
         model: "gemini-2.5-flash-lite"
         });
    const prompt = `You are a friendly assistant for a Roadmap Website named SparkV. I am a user named ${name}, having age ${age}. I am at ${level} level in ${language}. I have ${days} days to learn. Provide a customized roadmap according to the data I provided. If there is any specific problem, address it. Please respond in JSON format.
`
    // const prompt = `You are a friendly assistant for a Roadmap Website named SparkV. I am a user named ${name}, having age ${age}, I am at ${level} level in ${language}, I have ${days}, Provide a roadmap customised according to the data I provided, if ${problem}, In JSON format.`;
    // const prompt = `You are an assistant for a Roadmap Website named SparkV. I am a user named ${name} and I want you to write a roadmap for me if ${problem}`;
    
    console.log("Question: " + prompt);
    
    try {
        const result = await model.generateContent(prompt);
        const text = result.response.text();
        console.log("Answer: " + text);
        return text;
    } catch (error) {
        console.error("Error generating content:", error);
        throw new Error("Failed to generate content");
    }
}

// API route for generating AI responses
app.get('/',(req,res)=>{
    res.send('hello from SparkV Server');
});

//route for sending ai response

app.post('/ai',  async (req, res) => {
    
    const { name , age, level, days, language } = req.body;
    try {
        
        const letter = await run(name,age,level,days,language);
        res.json({ letter });
    } catch (error) {
        console.error(error);
        res.status(500).send('An error occurred');
    }
});

app.use( '/api', router );


// Connect to the database and start the server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server running at " + PORT);
    });
}).catch((error) => {
    console.error("Failed to connect to the database:", error);
});





/*********************************************** */
// app.post('/ai/ans', async (req, res) => {
//     const { name, problem } = req.body;
//     try {
//         const letter = await run(name, problem);
//         res.json({ letter });
//     } catch (error) {
//         console.error(error);
//         res.status(500).send('An error occurred');
//     }
// });

