export async function sendLeadToN8n(payload: {
    name: string;
    workEmail: string;
    company: string;
    websiteUrl: string;
    goal: string;
  }) {
    const webhookUrl = process.env.N8N_WEBHOOK_URL;
  
    if (!webhookUrl) {
      throw new Error("Missing N8N_WEBHOOK_URL");
    }
  
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  
    if (!response.ok) {
      throw new Error("Failed to send lead to n8n");
    }
  
    return response;
  }