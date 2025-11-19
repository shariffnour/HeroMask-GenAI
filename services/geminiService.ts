import { GoogleGenAI, Modality } from "@google/genai";

export const generateSuperHeroSelfie = async (
  imageBase64: string,
  promptModifier: string
): Promise<string> => {
  try {
    // Initialize the client
    // Note: In a real production app, you'd handle the API key more securely or via a backend proxy.
    // For this demo, we assume process.env.API_KEY is injected.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // Remove header if present (e.g., "data:image/jpeg;base64,")
    const cleanBase64 = imageBase64.split(',')[1] || imageBase64;

    const prompt = `Edit this image to make the person look like a superhero ${promptModifier}. 
    Maintain the person's lower face structure (mouth, chin) if the mask allows, so they are recognizable. 
    Ensure the mask fits the face geometry perfectly (form fitting). 
    High quality, photorealistic, cinematic 8k resolution. 
    Do not change the angle of the head. Merge the mask naturally with the skin.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: 'image/jpeg',
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    const parts = response.candidates?.[0]?.content?.parts;
    if (!parts || parts.length === 0) {
      throw new Error("No content generated");
    }

    const imagePart = parts.find(p => p.inlineData);
    
    if (imagePart && imagePart.inlineData) {
       return `data:image/png;base64,${imagePart.inlineData.data}`;
    }
    
    throw new Error("No image data found in response");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};