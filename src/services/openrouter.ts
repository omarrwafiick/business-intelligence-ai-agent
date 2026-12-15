import { AssistantMessage, LLMExecuteParams, LLMProvider } from "../interfaces/llmProvider.interface.js";

interface OpenRouterResponse {
  choices?: Array<{
    message: AssistantMessage;
    finish_reason: string;
    error?: { message: string; code?: number };
  }>;
  error?: { message: string };
}

export interface OpenRouterConfig {
  apiKey?: string;
  siteUrl?: string;
  siteName?: string;
  defaultModel?: string;
  defaultMaxTokens?: number;
  apiUrl?: string;
}

export class OpenRouterProvider implements LLMProvider {
  private readonly apiUrl: string;
  private readonly token: string;
  private readonly siteUrl: string;
  private readonly siteName: string;
  private readonly defaultModel: string;
  private readonly defaultMaxTokens: number;

  constructor(config: OpenRouterConfig = {}) {
    const token = config.apiKey ?? process.env.OPENROUTER_API_KEY;
    const siteUrl = config.siteUrl ?? process.env.YOUR_SITE_URL;
    const siteName = config.siteName ?? process.env.YOUR_SITE_NAME;

    if (!token || !siteUrl || !siteName) {
      throw new Error('Credential/s was not found to call OpenRouter API');
    }

    this.token = token;
    this.siteUrl = siteUrl;
    this.siteName = siteName;
    this.defaultModel = config.defaultModel ?? 'openai/gpt-4o';
    this.defaultMaxTokens = config.defaultMaxTokens ?? 1024;
    this.apiUrl = config.apiUrl ?? 'https://openrouter.ai/api/v1/chat/completions';
  }

  async execute({
    messages,
    tools,
    model = this.defaultModel,
    maxTokens = this.defaultMaxTokens,
  }: LLMExecuteParams): Promise<AssistantMessage> {
    const response = await fetch(this.apiUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.token}`,
        'HTTP-Referer': this.siteUrl,
        'X-Title': this.siteName,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages,
        max_tokens: maxTokens,
        ...(tools?.length ? { tools } : {}),
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenRouter HTTP ${response.status}: ${errorText}`);
    }

    const data = (await response.json()) as OpenRouterResponse;

    if (data.error) {
      throw new Error(`OpenRouter API Error: ${data.error.message}`);
    }

    const choice = data.choices?.[0];
    if (!choice) {
      throw new Error('OpenRouter returned an empty choices array');
    }

    if (choice.error) {
      throw new Error(`Provider Error: ${choice.error.message}`);
    }

    return choice.message;
  }
}