const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");
const puppeteer = require("puppeteer");


// Create Gemini AI client using API key
const ai = new GoogleGenAI({
    apiKey: process.env.Google_GEMINI_API_KEY
});


// Zod schema defines the EXACT structure
// we expect from Gemini response
const interviewReportSchema = z.object({

    // Match score between candidate and job
    matchScore: z.number(),

    // Technical interview questions
    technicalQuestions: z.array(
        z.object({

            // Interview question
            question: z.string(),

            // Why interviewer asks this
            intention: z.string(),

            // Suggested answer approach
            answer: z.string()

        })
    ).min(1), // Array cannot be empty


    // Behavioral interview questions
    behavioralQuestions: z.array(
        z.object({

            question: z.string(),
            intention: z.string(),
            answer: z.string()

        })
    ).min(1),


    // Missing skills
    skillGaps: z.array(
        z.object({

            skill: z.string(),

            severity: z.enum([
                "low",
                "medium",
                "high"
            ])

        })
    ).min(1),


    // Day-wise preparation plan
    preparationPlan: z.array(
        z.object({

            day: z.number(),

            focus: z.string(),

            tasks: z.array(z.string())

        })
    ).min(1),
    title: z.string()

});



// Main function
async function generateInterviewReport({

    resume,
    selfDescription,
    jobDescription

}) {

    // Prompt sent to Gemini AI
    const prompt = `

You are an AI interview preparation assistant.

Return ONLY valid JSON.

Use EXACTLY this structure:

{
  "title": string,
  "matchScore": number,
  "technicalQuestions": [
    {
      "question": string,
      "intention": string,
      "answer": string
    }
  ],
  "behavioralQuestions": [
    {
      "question": string,
      "intention": string,
      "answer": string
    }
  ],
  "skillGaps": [
    {
      "skill": string,
      "severity": "low" | "medium" | "high"
    }
  ],
  "preparationPlan": [
    {
      "day": number,
      "focus": string,
      "tasks": [string]
    }
  ]
}

IMPORTANT RULES:
- Use camelCase only
- Do NOT use snake_case
- Do NOT return arrays of strings
- Arrays must contain OBJECTS
- Do NOT add extra fields
- Generate a concise, professional title for the interview preparation report
- Minimum 5 technical questions
- Minimum 5 behavioral questions
- Minimum 3 skill gaps
- Minimum 7 preparation days

Resume:
${resume}

Self Description:
${selfDescription}

Job Description:
${jobDescription}

`;

    try {

        // Send request to Gemini
        const response = await ai.models.generateContent({

            model: "gemini-3-flash-preview",

            contents: prompt,

            config: {

                // Force JSON response
                responseMimeType: "application/json"

            }

        });


        // Convert JSON string to JS object
        const parsedResponse =JSON.parse(response.text);


        // Validate response structure using Zod
        const validatedResponse =interviewReportSchema.parse(parsedResponse);


        // Return clean validated data
        return validatedResponse;

    } catch (error) {

        console.log("FULL ERROR:");
        console.log(error);

        throw new Error(
            "Failed to generate interview report"
        );

    }
}

// ===============================
// Generate PDF From HTML
// ===============================
async function generatePdfFromHtml(htmlContent) {

    // Launch browser
    const browser = await puppeteer.launch();

    // Open new page
    const page = await browser.newPage();

    // Set HTML content
    await page.setContent(htmlContent,{ waitUntil: "networkidle0" });

    // Generate PDF
    const pdfBuffer = await page.pdf({

        format: "A4",

        margin: {
            top: "20mm",
            bottom: "20mm",
            left: "15mm",
            right: "15mm"
        }

    });

    // Close browser
    await browser.close();

    return pdfBuffer;
}


// ===============================
// Generate Resume PDF
// ===============================
async function generateResumePdf({ resume,selfDescription,jobDescription}) 
{

    // Schema for AI response
    const resumePdfSchema = z.object({html: z.string()});

    // Prompt
    const prompt = `

Generate a professional ATS-friendly resume.

Return ONLY valid JSON.

Use EXACTLY this structure:

{
   "html": "<html>...</html>"
}

IMPORTANT RULES:
- Return ONLY JSON
- Do NOT add extra fields
- The HTML must be clean and professional
- Resume should be ATS friendly
- Keep resume within 1-2 pages
- Highlight relevant skills for the job
- Make it look human-written

Resume:${resume}

Self Description:${selfDescription}

Job Description:${jobDescription}

`;

    try {

        // Generate content from Gemini
        const response = await ai.models.generateContent({

            model: "gemini-3-flash-preview",

            contents: prompt,

            config: {
                responseMimeType: "application/json"
            }

        });

        // Parse response
        const parsedResponse =JSON.parse(response.text);

        // Validate response
        const validatedResponse =resumePdfSchema.parse(parsedResponse);

        // Generate PDF
        const pdfBuffer =await generatePdfFromHtml(validatedResponse.html);

        return pdfBuffer;

    } catch (error) {

        console.log("FULL PDF ERROR:");
        console.log(error);

        throw new Error(
            "Failed to generate resume PDF"
        );

    }

}
    


// Export function
module.exports = {
    generateInterviewReport,
    generateResumePdf
};