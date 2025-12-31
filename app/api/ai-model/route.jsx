import { QUESTIONS_PROMPT } from "@/services/Constants";
import { NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req) {

    const { jobPosition, jobDescription, duration, type } = await req.json();

    const FINAL_PROMPT = QUESTIONS_PROMPT
     .replace('{{jobTitle}}', jobPosition)
     .replace('{{jobDescription}}', jobDescription)
     .replace('{{duration}}', duration)
     .replace('{{type}}', type)


    try {
        const openai = new OpenAI({
            baseURL: 'https://openrouter.ai/api/v1',
            apiKey: process.env.OPENROUTER_API_KEY,
        })
    
        const completion = await openai.chat.completions.create({
            model: 'xiaomi/mimo-v2-flash:free',
            messages: [
                { role: 'user', content: FINAL_PROMPT }
            ]
        })
        console.log(completion.choices[0].message)
        return NextResponse.json(completion.choices[0].message)
    } catch (e) {
        console.log(e);
        return NextResponse.json(e)
    }
}



// Other Models:

// openai/gpt-oss-20b:free
// allenai/olmo-3.1-32b-think:
// xiaomi/mimo-v2-flash:free