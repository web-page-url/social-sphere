
import { GoogleGenAI, Type } from "@google/genai";
import type { Tone, Platform } from '../types';

// This is a placeholder for the API key, which should be handled by the environment.
const apiKey = process.env.API_KEY;
if (!apiKey) {
    console.warn("API_KEY environment variable not set. Using a placeholder.");
}
const ai = new GoogleGenAI({ apiKey: apiKey || "YOUR_API_KEY" });

export const createImagePrompt = async (idea: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Based on the following social media post idea, create a concise, visually descriptive prompt for an AI image generator. The prompt should be a single phrase focusing on objects, scenery, and mood. Do not include text in the prompt. Make it artistic and compelling. Idea: "${idea}"`
        });
        return response.text.trim();
    } catch (error) {
        console.error("Error creating image prompt:", error);
        throw new Error("Failed to generate an image prompt.");
    }
};

export const generateSocialMediaPosts = async (idea: string, tone: Tone): Promise<{ [key in Platform]: string }> => {
    const prompt = `You are an expert social media manager. Your task is to generate content for LinkedIn, Twitter/X, and Instagram based on a user's idea and a specified tone.

    **User Idea:** "${idea}"
    **Tone:** "${tone}"

    **Instructions:**
    1.  **LinkedIn:** Create a professional, insightful post suitable for a professional audience. Use professional language and structure, and end with an engaging question.
    2.  **Twitter/X:** Create a short, punchy, and concise post under 280 characters. Use 2-3 relevant hashtags.
    3.  **Instagram:** Create a visually-focused caption. Start with a hook, provide value, and end with a call-to-action. Include a block of 5-7 relevant hashtags.

    Provide the output in the specified JSON format.`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        linkedinPost: { type: Type.STRING },
                        twitterPost: { type: Type.STRING },
                        instagramPost: { type: Type.STRING },
                    },
                    required: ['linkedinPost', 'twitterPost', 'instagramPost'],
                }
            }
        });
        
        const jsonResponse = JSON.parse(response.text.trim());
        return {
            linkedin: jsonResponse.linkedinPost,
            twitter: jsonResponse.twitterPost,
            instagram: jsonResponse.instagramPost,
        };
    } catch (error) {
        console.error("Error generating social media posts:", error);
        throw new Error("Failed to generate text content.");
    }
};

export const generateImage = async (prompt: string, aspectRatio: '1:1' | '16:9' | '4:3'): Promise<string> => {
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: `cinematic photo, ${prompt}`,
            config: {
                numberOfImages: 1,
                aspectRatio: aspectRatio,
                outputMimeType: 'image/png'
            }
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64Image = response.generatedImages[0].image.imageBytes;
            return `data:image/png;base64,${base64Image}`;
        }
        throw new Error("No image was generated.");

    } catch (error) {
        console.error(`Error generating image with aspect ratio ${aspectRatio}:`, error);
        throw new Error(`Failed to generate image for aspect ratio ${aspectRatio}.`);
    }
};
