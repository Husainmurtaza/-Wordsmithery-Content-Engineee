
export interface GenerateContentParams {
  toneName: string;
  toneDescription: string;
  region: string;
  promotion: string;
  details: string;
}

const WEBHOOK_URL = 'https://n8n.srv846726.hstgr.cloud/webhook/5c2aa3b8-401c-4988-9f2e-2fad357496b4';

export const generateContent = async (params: GenerateContentParams): Promise<string> => {
  const { toneName, region, promotion, details } = params;
  
  // Mapping local state to the specific payload format required by the API
  // Note: API expects an array for regions even if it's one region
  const payload = {
    Platform: "Website",
    Promotion: promotion,
    regions: [region],
    tone: toneName,
    content: details
  };

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const rawText = await response.text();
    
    try {
      const data = JSON.parse(rawText);

      if (typeof data === 'string') return data;
      
      if (Array.isArray(data)) {
        const firstItem = data[0];
        if (typeof firstItem === 'string') return firstItem;
        if (firstItem && typeof firstItem.content === 'string') return firstItem.content;
        return JSON.stringify(firstItem);
      }

      if (data && typeof data.content === 'string') return data.content;
      
      return rawText;
    } catch (parseError) {
      return rawText;
    }

  } catch (error) {
    console.error("Content Generation Error:", error);
    throw new Error("Failed to generate content.");
  }
};
