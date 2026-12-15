import { AgentTool } from "../../interfaces/agentTool.interface.js";
import { ChatMessage, LLMProvider, ToolDefinition } from "../../interfaces/llmProvider.interface.js";

export class Agent {
  private readonly toolMap: Map<string, AgentTool>;
  private readonly toolDefinitions: ToolDefinition[];

  constructor(
    private readonly llm: LLMProvider,
    tools: AgentTool[],
    private readonly maxSteps = 5
  ) {
    this.toolMap = new Map(tools.map((t) => [t.definition.function.name, t]));
    this.toolDefinitions = tools.map((t) => t.definition);
  }

  async run(userPrompt: string): Promise<string> {
    const messages: ChatMessage[] = [
      { role: 'system', content: 'You are a helpful AI assistant with access to tools.' },
      { role: 'user', content: userPrompt },
    ];

    for (let step = 0; step < this.maxSteps; step++) {
      const assistantMessage = await this.llm.execute({
        messages,
        tools: this.toolDefinitions,
      });
      messages.push(assistantMessage);

      if (!assistantMessage.tool_calls?.length) {
        return assistantMessage.content ?? '';
      }

      for (const call of assistantMessage.tool_calls) {
        const tool = this.toolMap.get(call.function.name);
        const args = JSON.parse(call.function.arguments);

        const result = tool
          ? await tool.execute(args)
          : { error: `Unknown tool: ${call.function.name}` };

        messages.push({
          role: 'tool',
          tool_call_id: call.id,
          content: JSON.stringify(result),
        });
      }
    }

    throw new Error(`Agent exceeded maximum steps (${this.maxSteps})`);
  }
}