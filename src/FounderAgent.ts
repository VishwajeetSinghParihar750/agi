import { ai } from "./GeminiClient.js";

export class FounderAgent {
  constructor(
    private readonly name: string,
    private readonly systemPrompt: string,
  ) {}

  async think(memory: string, inbox: string) {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: [
        `Memory:\n${memory}`,
        `Message:\n${inbox}`
      ],
      config: {
        systemInstruction: this.systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            thought: {
              type: "STRING",
              description: "Your internal thinking process, reasoning, and analysis."
            },
            message: {
              type: "STRING",
              description: "Message to the other cofounder describing your actions and thoughts."
            },
            action: {
              type: "OBJECT",
              description: "The action to execute, or null if no action is needed.",
              properties: {
                type: {
                  type: "STRING",
                  enum: ["bash", "write_memory"]
                },
                payload: {
                  type: "STRING",
                  description: "The bash command or memory content to write/append."
                }
              },
              required: ["type", "payload"]
            }
          },
          required: ["thought", "message"]
        }
      },
    });

    return response.text ?? "";
  }
}