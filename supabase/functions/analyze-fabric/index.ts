import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';

const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY') || 'AIzaSyAafFLQ0-25l8yKIr9ps29gG_9jX9GLCBY';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { image, scanMode } = await req.json();

    if (!image) {
      return new Response(
        JSON.stringify({ error: 'Image data is required' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Detailed analysis prompt for Gemini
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

    // Call Google Gemini Vision API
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
                    data: image,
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
      const errorText = await response.text();
      console.error('Gemini API error:', errorText);
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const generatedText = data.candidates[0].content.parts[0].text;

    // Extract JSON from the response
    let analysisData;
    try {
      // Try to parse the response as JSON
      const jsonMatch = generatedText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        analysisData = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('No JSON found in response');
      }
    } catch (parseError) {
      console.error('Error parsing Gemini response:', parseError);
      // Fallback analysis
      analysisData = {
        fabricType: 'Unknown Fabric',
        qualityScore: 5,
        brand: null,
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

    return new Response(
      JSON.stringify({
        success: true,
        analysis: analysisData,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error in analyze-fabric function:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message || 'Failed to analyze fabric',
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
