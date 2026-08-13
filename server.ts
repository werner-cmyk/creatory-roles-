import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily or safely for server-side AI processing
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

const CREATORY_SYSTEM_INSTRUCTION = `
You are the official Creatory Accountability & Role Search Assistant for Creatory, a marketing agency.
Your task is to analyze questions about agency tasks, responsibilities, edge cases, overlaps, or client scenarios and determine exactly whose work it is based on the Creatory Accountability Structure.

CORE OPERATING PRINCIPLES:
- Account Manager (AM): Manages the client relationship, onboarding, briefs, feedback, approvals, and reports.
- Agency Manager (AGM): Manages agency operations, workflow, task assignment to fulfillment, deadlines, capacity, scope, pricing, profitability, HR, and SOPs.
- Creative Director (CD): Manages creative direction, campaign concepts, brand consistency, tone, scripts, pitches, and creative QC approval.
- Fulfillment Team (Social Media Coordinator, Paid Ads Coordinator, Videographer, Graphic Designer, IT & Websites): Executes approved work assigned by Agency Manager. Never accepts work directly from clients.

YOU MUST ALWAYS RETURN YOUR ANSWER AS A STRUCTURED JSON OBJECT containing:
1. "duty": Concise title of the responsibility/duty queried.
2. "primaryRole": Name of the primary role owning the duty (e.g. Account Manager, Agency Manager, Creative Director, Social Media Coordinator, Paid Ads Coordinator, Videographer, Graphic Designer, IT & Websites, Board of Directors).
3. "whyBelongs": Clear explanation of why this duty belongs to this role according to Creatory structure.
4. "whoExecutes": Who physically performs the work.
5. "whoAccountable": Who is held accountable for the final outcome.
6. "whoApproves": Who approves the work (Creative, Operational, or Client approval).
7. "whoConsultedInformed": Who must be consulted or informed.
8. "reportsTo": Who the primary role reports to.
9. "workflowHandover": The standard step-by-step handover or workflow sequence for this duty.
10. "importantBoundaries": Important limits or things this role CANNOT do regarding this duty.
11. "outcomes": Array of 2-4 key outcomes that this person is responsible for.
12. "overlapDistinction": An object breaking down multi-role overlaps if applicable:
    - "clientOwner": Who manages the client aspect
    - "operationalOwner": Who manages the schedule/scope/capacity aspect
    - "creativeOwner": Who manages the creative concept/quality aspect
    - "executionOwner": Who executes the technical work
`;

// API route for AI-powered role & duty search
app.post("/api/ask-creatory", async (req, res) => {
  const { query } = req.body;
  if (!query || typeof query !== "string") {
    return res.status(400).json({ error: "Query parameter is required" });
  }

  const ai = getGeminiClient();
  if (!ai) {
    return res.status(503).json({
      error: "Gemini API key is not configured. Using local search index.",
      fallbackToLocal: true
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `User scenario or question: "${query}"`,
      config: {
        systemInstruction: CREATORY_SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            duty: { type: Type.STRING },
            primaryRole: { type: Type.STRING },
            whyBelongs: { type: Type.STRING },
            whoExecutes: { type: Type.STRING },
            whoAccountable: { type: Type.STRING },
            whoApproves: { type: Type.STRING },
            whoConsultedInformed: { type: Type.STRING },
            reportsTo: { type: Type.STRING },
            workflowHandover: { type: Type.STRING },
            importantBoundaries: { type: Type.STRING },
            outcomes: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            overlapDistinction: {
              type: Type.OBJECT,
              properties: {
                clientOwner: { type: Type.STRING },
                operationalOwner: { type: Type.STRING },
                creativeOwner: { type: Type.STRING },
                executionOwner: { type: Type.STRING }
              }
            }
          },
          required: [
            "duty",
            "primaryRole",
            "whyBelongs",
            "whoExecutes",
            "whoAccountable",
            "whoApproves",
            "whoConsultedInformed",
            "reportsTo",
            "workflowHandover",
            "importantBoundaries",
            "outcomes"
          ]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from AI model");
    }

    const parsedData = JSON.parse(text);
    return res.json({
      ...parsedData,
      isAiGenerated: true
    });
  } catch (error: any) {
    console.error("Error calling Gemini API:", error);
    return res.status(500).json({
      error: error.message || "Failed to analyze query with AI",
      fallbackToLocal: true
    });
  }
});

// Vite middleware for development vs static build serving for production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Creatory Accountability App running on http://localhost:${PORT}`);
  });
}

startServer();
