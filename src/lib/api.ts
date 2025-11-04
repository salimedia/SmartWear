import type { FabricAnalysis } from '../types';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export async function analyzeFabric(
  base64Image: string
): Promise<FabricAnalysis> {
  const analysisPrompt = `You are an expert textile analyst. Analyze this fabric image in detail and provide a comprehensive assessment in JSON format. Your response must be valid JSON only, no additional text.

Provide your analysis in this exact JSON structure:
{
  "fabricType": "specific fabric type (e.g., 100% Cotton, Polyester Blend, Silk, etc.)",
  "qualityScore": number from 1-10,
  "brand": "brand name if visible, otherwise null",
  "price": "estimated price range (e.g., $20-$40)",
  "careInstructions": ["instruction 1", "instruction 2", "instruction 3"],
  "durability": "High/Medium/Low with brief explanation",
  "comfort": "High/Medium/Low with brief explanation",
  "chemicalTreatments": ["treatment 1", "treatment 2"] or [],
  "recommendations": ["recommendation 1", "recommendation 2"]
}

Analyze:
- Fabric composition and weave pattern
- Quality indicators (thread count, finish, construction)
- Brand identification from labels or patterns
- Appropriate care methods
- Durability and comfort levels
- Any visible treatments or finishes
- Usage recommendations`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: analysisPrompt },
                {
                  inline_data: {
                    mime_type: 'image/jpeg',
                    data: base64Image,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.4,
            topK: 32,
            topP: 1,
            maxOutputTokens: 2048,
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    const generatedText = data.candidates[0].content.parts[0].text;

    // Extract JSON from the response
    const jsonMatch = generatedText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const analysisData = JSON.parse(jsonMatch[0]);
      return analysisData;
    } else {
      throw new Error('No JSON found in response');
    }
  } catch (error) {
    console.error('Error analyzing fabric:', error);
    // Return fallback analysis
    return {
      fabricType: 'Unknown Fabric',
      qualityScore: 5,
      brand: undefined,
      price: 'Unable to estimate',
      careInstructions: [
        'Machine wash cold',
        'Tumble dry low',
        'Iron on low heat if needed',
      ],
      durability: 'Medium - Standard fabric construction',
      comfort: 'Medium - Average comfort level',
      chemicalTreatments: [],
      recommendations: [
        'Follow care label instructions',
        'Test cleaning method on small area first',
      ],
    };
  }
}
