# Vibe Coder - Prompt Improver

A full-stack web application that transforms simple website ideas into detailed, professional design prompts using Google's Gemini AI.

## ✨ Features

- 🎨 **AI-Powered Prompt Enhancement**: Transforms basic ideas into detailed design specifications using Gemini AI
- ✨ **Beautiful UI/UX**: Modern, responsive design with gradient backgrounds and smooth animations
- 📋 **Copy to Clipboard**: One-click copy functionality for improved prompts
- ⚡ **Fast & Responsive**: Built with React 19 and Vite for optimal performance
- 🔒 **Secure**: Environment-based API key management
- 🎯 **Smart Model Selection**: Automatically finds and uses available Gemini models

## 🛠️ Tech Stack

- **Frontend**: 
  - React 19
  - Vite 7
  - Vanilla CSS (no framework dependencies)
- **Backend**: 
  - Node.js
  - Express 5
- **AI**: 
  - Google Gemini AI (@google/generative-ai)
  - Automatic model detection and fallback

## 📦 Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Google Gemini API key ([Get one here](https://aistudio.google.com/app/apikey))

### Step 1: Clone and Install

```bash
# Clone the repository
git clone <repository-url>
cd web-react-app

# Install all dependencies (root, frontend, and backend)
npm run install:all
```

Or install manually:

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend && npm install && cd ..

# Install backend dependencies
cd backend && npm install && cd ..
```

### Step 2: Configure Environment Variables

Create a `.env` file in the **root directory** (not in frontend or backend):

```bash
# Create .env file in root
touch .env
```

Add your configuration:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3001
```

**Note:** The backend server will automatically load the `.env` file from the root directory.

**Get your Gemini API key:**
1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Create a new API key
4. Copy and paste it into your `.env` file

## 🚀 Running the Application

### Option A: Run Both Services Together (Recommended)

From the root directory:

```bash
npm run dev:full
```

This will start both the backend server and frontend dev server simultaneously.

### Option B: Run Services Separately

**Terminal 1 - Backend Server (from root):**
```bash
npm run dev:backend
```

Or from backend directory:
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend Dev Server (from root):**
```bash
npm run dev:frontend
```

Or from frontend directory:
```bash
cd frontend
npm run dev
```

### Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/api/health
- **Available Models**: http://localhost:3001/api/models

## 📖 Usage

1. **Enter Your Idea**: Type a simple website idea in the textarea (e.g., "A site for a local coffee shop")
2. **Improve Prompt**: Click the "Improve Prompt" button
3. **Wait for AI**: The application will automatically find and use an available Gemini model
4. **Copy Result**: Use the "Copy to Clipboard" button to copy the enhanced prompt

## 💡 Example

**Input:**
```
A site for a local coffee shop
```

**Output:**
```
Core Concept: An inviting digital storefront for 'The Daily Grind' artisanal coffee house.

Target Audience: Coffee enthusiasts, local community members, and artisanal coffee lovers seeking quality brews and community connection.

Design Style: Warm, rustic, and community-focused with moody lighting photography, serif typography, and organic shapes.

Key Features:
- Interactive brew menu with detailed descriptions
- Bean Subscription portal for recurring orders
- Live community event calendar
- Local sourcing and sustainability information

Color Palette & Typography:
- Deep espresso browns (#3E2723, #5D4037)
- Cream whites (#FFF8E1, #F5F5DC)
- Forest green accents (#2E7D32, #4CAF50)
- Serif typography (Playfair Display, Merriweather) for headings
- Sans-serif (Inter, Open Sans) for body text
```

## 🔌 API Endpoints

### POST `/api/improve-prompt`

Transforms a simple website idea into a detailed design prompt.

**Request:**
```json
{
  "userInput": "A site for a local coffee shop"
}
```

**Response:**
```json
{
  "improvedPrompt": "Core Concept: An inviting digital storefront...",
  "modelUsed": "gemini-pro"
}
```

**Error Response:**
```json
{
  "error": "Error message",
  "details": "Detailed error information",
  "triedModels": ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-pro"]
}
```

### GET `/api/health`

Health check endpoint to verify server status.

**Response:**
```json
{
  "status": "ok"
}
```

### GET `/api/models`

Lists available Gemini models for your API key.

**Response:**
```json
{
  "message": "Available Gemini models for your API key",
  "models": [
    {
      "name": "gemini-pro",
      "displayName": "Gemini Pro",
      "description": "Model description"
    }
  ],
  "totalFound": 1
}
```

## 📁 Project Structure

```
web-react-app/
├── frontend/            # React frontend application
│   ├── src/
│   │   ├── App.jsx      # Main React component
│   │   ├── App.css      # Component-specific styles
│   │   ├── index.css    # Global styles and utilities
│   │   └── main.jsx     # Application entry point
│   ├── public/          # Static assets
│   ├── index.html       # HTML template
│   ├── vite.config.js   # Vite configuration
│   ├── eslint.config.js # ESLint configuration
│   └── package.json     # Frontend dependencies
├── backend/             # Express backend server
│   ├── server.js        # Express server with Gemini integration
│   └── package.json     # Backend dependencies
├── .env                 # Environment variables (not in git)
├── .gitignore           # Git ignore rules
├── package.json         # Root package.json with workspace scripts
└── README.md            # This file
```

## 🔧 Development

### Available Scripts

**Root directory:**
- `npm run install:all` - Install all dependencies (root, frontend, backend)
- `npm run dev:full` - Start both frontend and backend together
- `npm run dev:frontend` - Start frontend dev server only
- `npm run dev:backend` - Start backend server only
- `npm run build` - Build frontend for production
- `npm run start:backend` - Start backend in production mode

**Frontend directory (`cd frontend`):**
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

**Backend directory (`cd backend`):**
- `npm run dev` - Start Express server
- `npm start` - Start server in production mode

### Development Features

- **Hot Module Replacement**: Frontend updates automatically on file changes
- **CORS Enabled**: Backend configured for local development
- **Automatic Model Detection**: Server automatically finds available Gemini models
- **Error Handling**: Comprehensive error messages and fallback mechanisms

## 🎨 Styling

This project uses **vanilla CSS** (no CSS frameworks). Styles are organized as:

- **Global Styles** (`index.css`): Base styles, utilities, and animations
- **Component Styles** (`App.css`): Component-specific styling

## 🔐 Security Notes

- Never commit your `.env` file to version control
- Keep your Gemini API key secure
- The `.env` file is already included in `.gitignore`

## 🐛 Troubleshooting

### Model Not Found Error

If you encounter model errors:
1. Check your `GEMINI_API_KEY` in `.env`
2. Visit `/api/models` to see available models
3. Ensure your API key has proper permissions
4. Try getting a new API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### Server Connection Issues

- Ensure the backend is running on port 3001
- Check that no other application is using port 3001
- Verify CORS settings if accessing from a different origin

## 📝 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Made with ❤️ using React, Express, and Google Gemini AI**
# web-react-app
