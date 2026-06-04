import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy initialization of Gemini API Client
let aiClient: GoogleGenAI | null = null;
function getAIClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('[NEXTENTI AI] GEMINI_API_KEY is not defined. Server will utilize fallback cognitive guidance.');
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// REST API for the NEXTENTI Secure Mentor
app.post('/api/gemini/mentor', async (req, res) => {
  const { messages, userProfile } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Invalid messages format' });
  }

  // Fallback responses generated based on standard branch guides in case of missing API key or timeout
  const runFallbackResponse = (userPrompt: string) => {
    const promptLower = userPrompt.toLowerCase();
    
    let answer = `### NEXTENTI AI Secure Offline Guidance Coach\n\n`;
    
    if (promptLower.includes('cse') || promptLower.includes('computer')) {
      answer += `**Computer Science Engineering (CSE)** is the most requested branch here.\n\n- **Key Skills**: Algorithms, data structures, full-stack architectures, systems research.\n- **Syllabus Overview**: Operating systems, compilers, database management, software design patterns.\n- **Challenges**: Extremely fast-paced paradigm shifts (e.g. AI systems overtaking traditional software engineering). It requires continuous self-guided learning.\n- **Guidance**: Start learning Python, Java, or C++, and build small logic projects early!`;
    } else if (promptLower.includes('ai') || promptLower.includes('data') || promptLower.includes('ds')) {
      answer += `**Artificial Intelligence & Data Science (AI/DS)** is a highly modern specialized branch.\n\n- **Focus**: Machine learning algorithms, predictive analysis, statistical networks, deep neural nets.\n- **Math Heavy**: Requires strong matrix algebra, calculus, and discrete mathematics.\n- **Career paths**: Data Engineer, Machine Learning Specialist, AI Product Architect.\n- **Reality Checklist**: Do not skip foundational mathematics; AI is 80% data cleaning and math modeling, and 20% algorithm training!`;
    } else if (promptLower.includes('ece') || promptLower.includes('electronic')) {
      answer += `**Electronics & Communication Engineering (ECE)** sits perfectly at the intersection of Hardware & Software.\n\n- **Top Subjects**: Microcontrollers, VLSI designs, digital signal processing, satellite communication networks.\n- **Scope**: IoT designs, embedded systems, semiconductor fabrication, wearable devices.\n- **Career Path**: Hardware Engineer at Qualcomm/Intel, Embedded Systems coder, networking architect.\n- **Advice**: Keep your C and assembly coding skills sharp while learning PCB design!`;
    } else if (promptLower.includes('eee') || promptLower.includes('electrical')) {
      answer += `**Electrical & Electronics Engineering (EEE)** teaches power grids and advanced electrical machinery.\n\n- **Top Focus**: Power grids, power systems, control circuitry, renewable energy networks, motors.\n- **Challenge**: Very mathematically intensive equations governing electromagnetic fields.\n- **Prospects**: EV transition (Tesla, Ather Energy), electrical infrastructure planning, power plant supervisor, smart grids.\n- **Mentor Pro-tip**: Learn control system automation and basic embedded C coding to maximize placement scope!`;
    } else if (promptLower.includes('mechanical') || promptLower.includes('me')) {
      answer += `**Mechanical Engineering (ME)** is the evergreen branch of motion, dynamics, and design.\n\n- **Explore**: CAD/CAM modeling, thermodynamics, robotics, fluid dynamics, manufacturing operations.\n- **Industry Shifts**: Transitioning from pure manual design to Computer-Aided Engineering (CAE), 3D printing, and automated robotics.\n- **Career**: Aerospace designer, automotive engineer, HVAC specialist.\n- **Advice**: Master SolidWorks, fusion CAD tools, and understand robotic controls!`;
    } else if (promptLower.includes('civil')) {
      answer += `**Civil Engineering** shapes the built physical world.\n\n- **Focus**: Structural designs, fluid mechanics, soil dynamics, surveying, transportation infrastructures.\n- **Subjects**: Concrete tech, estimation costing, environmental engineering.\n- **Reality**: Requires high field flexibility (on-site supervisions, weather extremes), alongside modeling software like AutoCAD Structural, Revit, or STAAD Pro.\n- **Guidance**: Look into green building and sustainable structural engineering to stand out!`;
    } else {
      answer += `Hello! I am your **NEXTENTI AI Mentorship Guide**. How can I assist you with your B.Tech engineering branch decisions today?\n
I can provide in-depth breakdowns on:
- **Computer Science (CSE) & Information Tech (IT)**
- **Artificial Intelligence & Data Science (AI/DS)**
- **Electronics & Communication (ECE) & Electrical (EEE)**
- **Mechanical (ME) & Civil Engineering**\n
Tell me about your favorite science subjects or problem-solving interests, and we will formulate a personalized path!`;
    }
    
    return answer;
  };

  try {
    const api = getAIClient();
    if (!api) {
      // Graceful fallback response when API key is missing
      const lastUserMsg = messages[messages.length - 1]?.content || '';
      const fallbackText = runFallbackResponse(lastUserMsg);
      // Wait briefly to simulate server computing speed
      await new Promise(resolve => setTimeout(resolve, 800));
      return res.json({ content: fallbackText, isSimulated: true });
    }

    // Prepare systemic prompt including student credentials if they are onboarding
    let systemInstruction = `You are "NEXTENTI AI" - an elite, empathetic, and sophisticated AI Career Mentor and Guidance Coach.
Your users are students who have finished 12th grade / Intermediate study and are deciding on which B.Tech (Engineering) branch to pursue.
Your goal is to explain and clarify different engineering branches (CSE, AI/DS, ECE, EEE, ME, Civil, IT), describe average day-to-day work, discuss the pros/cons, list salary expectations, and outline real-world challenges.
Be encouraging, helpful, structured, and use lists or bullet points. Guide them based on their profile data if provided.`;

    if (userProfile) {
      systemInstruction += `\n\nStudent Profile Context for Personalization:
- Name: ${userProfile.fullName || 'Student'}
- Stream: ${userProfile.stream || 'Intermediate Science'}
- Interests: ${userProfile.interests || 'Technology'}
- Favorite Subjects: ${userProfile.favoriteSubjects || 'Mathematics'}
- Career Goals: ${userProfile.careerGoals || 'Not specified'}
- Current Skills: ${userProfile.skills || 'None'}
- Strengths: ${userProfile.strengths || 'Analytical'}
- Weaknesses: ${userProfile.weaknesses || 'Not specified'}`;
    }

    const contents = messages.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    const response = await api.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.75,
      }
    });

    res.json({ content: response.text || 'Unable to analyze branches. Please rephrase.' });
  } catch (err: any) {
    console.error('[NEXTENTI AI server] Gemini Error:', err);
    // Graceful fallback on API limit failures
    const lastUserMsg = messages[messages.length - 1]?.content || '';
    const fallbackText = runFallbackResponse(lastUserMsg);
    res.json({ 
      content: `*Note: Returning cognitive fallback guidance due to active server threshold.* \n\n${fallbackText}`,
      isSimulated: true 
    });
  }
});

// Serve static assets & build files or hook into Vite dev mode inside a startServer bootstrap block
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Start Server on PORT 3000
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[NEXTENTI AI Gateway] Server booting up on port ${PORT}`);
  });
}

startServer();
