import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import https from 'https';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env from root directory (one level up from backend)
dotenv.config({ path: join(__dirname, '..', '.env') });

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const SYSTEM_PROMPT = `Create a modern, responsive website for a small local business that showcases services, includes an about section, customer testimonials, and a contact form. The design should be clean, professional, and mobile-friendly`;

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Function to get available models from Gemini API
async function getAvailableModels() {
  return new Promise((resolve, reject) => {
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`;
    
    https.get(url, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const jsonData = JSON.parse(data);
          resolve(jsonData.models || []);
        } catch (error) {
          console.error('Error parsing models response:', error);
          resolve([]);
        }
      });
    }).on('error', (error) => {
      console.error('Error fetching available models:', error);
      resolve([]); // Return empty array instead of rejecting
    });
  });
}

// Function to find a working model
async function findWorkingModel() {
  // First, try to get available models from API
  const availableModels = await getAvailableModels();
  
  // Extract model names that support generateContent
  const supportedModels = availableModels
    .filter(model => 
      model.supportedGenerationMethods && 
      model.supportedGenerationMethods.includes('generateContent')
    )
    .map(model => model.name.replace('models/', ''))
    .filter(name => name.includes('gemini'));
  
  // Default fallback models if API call fails
  const defaultModels = ['gemini-1.5-flash', 'gemini-1.5-pro', 'gemini-pro'];
  
  // Use available models if found, otherwise use defaults
  const modelsToTry = supportedModels.length > 0 ? supportedModels : defaultModels;
  
  return modelsToTry;
}

app.post('/api/improve-prompt', async (req, res) => {
  try {
    const { userInput } = req.body;

    if (!userInput || userInput.trim().length === 0) {
      return res.status(400).json({ error: 'User input is required' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ 
        error: 'Gemini API key is not configured. Please set GEMINI_API_KEY in your .env file.' 
      });
    }

    // Get available models
    const modelsToTry = await findWorkingModel();
    
    let improvedPrompt = null;
    let lastError = null;
    let workingModel = null;
    
    // Try each model until one works
    for (const modelName of modelsToTry) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        
        // Combine system prompt with user input
        const prompt = `${SYSTEM_PROMPT}\n\nUser's website idea: ${userInput}`;
        
        const result = await model.generateContent(prompt);
        const response = await result.response;
        improvedPrompt = response.text();
        workingModel = modelName;
        console.log(`✓ Successfully used model: ${modelName}`);
        break; // Success, exit loop
      } catch (error) {
        lastError = error;
        console.log(`✗ Model ${modelName} failed: ${error.message}`);
        continue; // Try next model
      }
    }
    
    if (!improvedPrompt) {
      const errorMsg = lastError?.message || 'All models failed';
      return res.status(500).json({ 
        error: 'Failed to generate response. No available models worked with your API key.',
        details: errorMsg,
        triedModels: modelsToTry,
        suggestion: 'Please check your GEMINI_API_KEY in .env file. Get a new key from https://aistudio.google.com/app/apikey'
      });
    }

    res.json({ 
      improvedPrompt,
      modelUsed: workingModel // Include which model worked for debugging
    });
  } catch (error) {
    console.error('Error improving prompt:', error);
    
    // Provide helpful error message for model not found errors
    if (error.message && error.message.includes('404') && error.message.includes('not found')) {
      return res.status(500).json({ 
        error: 'Model not found. The gemini-pro model may not be available with your API key. Please check your Gemini API key permissions or try a different model.',
        details: error.message
      });
    }
    
    res.status(500).json({ 
      error: error.message || 'Failed to improve prompt. Please try again.' 
    });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Helper endpoint to list available models (for debugging)
app.get('/api/models', async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ 
        error: 'Gemini API key is not configured.' 
      });
    }
    
    const availableModels = await getAvailableModels();
    const supportedModels = availableModels
      .filter(model => 
        model.supportedGenerationMethods && 
        model.supportedGenerationMethods.includes('generateContent')
      )
      .map(model => ({
        name: model.name.replace('models/', ''),
        displayName: model.displayName,
        description: model.description
      }));
    
    res.json({ 
      message: 'Available Gemini models for your API key',
      models: supportedModels,
      totalFound: supportedModels.length,
      note: supportedModels.length > 0 
        ? 'These models are available and support generateContent'
        : 'No models found. Check your API key or try default models.'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

