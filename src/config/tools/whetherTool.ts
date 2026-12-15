import { AgentTool } from "../../interfaces/agentTool.interface.js";
import { ToolDefinition } from "../../interfaces/llmProvider.interface.js";

export class WeatherTool implements AgentTool<{ city: string }> {
  readonly definition: ToolDefinition = {
    type: 'function',
    function: {
      name: 'get_weather',
      description: 'Get the current weather for a given city',
      parameters: {
        type: 'object',
        properties: {
          city: { type: 'string', description: 'City name, e.g. Alexandria' },
        },
        required: ['city'],
      },
    },
  };

  async execute({ city }: { city: string }) {
    return { city, tempCelsius: 21, condition: 'Partly cloudy' };
  }
}