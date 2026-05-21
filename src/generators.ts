import { geminiGenerateText } from "./gemini";

export async function generateTheory(params: {
    subject: string;
    aim: string;
    code: string;
}): Promise<string> {
    const prompt =
        `You are writing a college practical file.
    Write THEORY in simple language (6-10 lines).
    Subject: ${params.subject}
    Aim/Topic: ${params.aim}
    Reference Code:
    ${params.code}

    Rules:
    - Keep it original and concise.
    - No headings, only paragraph text.`;

    return geminiGenerateText({ prompt });
}

export async function generateConclusion(params: {
    subject: string;
    aim: string;
    code: string;
    outputText: string;
}): Promise<string> {
    const prompt =
        `You are writing a college practical file.
    Write CONCLUSION (3-5 lines).
    Subject: ${params.subject}
    Aim/Topic: ${params.aim}
    Code: ${params.code}
    Observed Output:
    ${params.outputText}

    Rules:
    - Simple language.
    - No headings, only paragraph text.`;

    return geminiGenerateText({ prompt });
}

export async function generateViva(params: {
    subject: string;
    aim: string;
    code: string;
}): Promise<string[]> {
    const prompt =
        `Tomorrow is my practical viva of
    Subject: ${params.subject};
    Generate most frequently asked questions for
    Practical Aim: ${params.aim}
    Code Context: ${params.code}
    
    Return ONLY a numbered list (1. ... 2. ...).
    Give a list of 5-10 questions with short and precise viva type answers`

    const text = await geminiGenerateText({ prompt });

    // parse numbered list into array
    return text
        .split("\n")
        .map(l => l.trim())
        .filter(Boolean) //item => Boolean(item)
        .map((l, i) => `${i + 1}. ${l.replace(/^\d+[\.\)]\s*/, "")}`)
    // l -> element (line text)
    // i -> index (position in array)
}

