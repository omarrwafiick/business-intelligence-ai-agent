import { ToolDefinition } from "./llmProvider.interface.js";

export interface AgentTool<TArgs = any> {
  definition: ToolDefinition;
  execute(args: TArgs): Promise<unknown>;
}