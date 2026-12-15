import { WeatherTool } from "./config/tools/whetherTool.js";
import { Agent } from "./core/agent/agent.js";
import { OpenRouterProvider } from "./services/openrouter.js";
import { ConsolePrompt } from "./UI/console/consolePrompt.js";

async function main() {
  const prompt = new ConsolePrompt();
  try {
    await prompt.print('App started...', "info");

    const callAgent = await prompt.ask<boolean>('Need whether in cairo?');

    if(callAgent){
        const provider = new OpenRouterProvider();
        const agent = new Agent(provider, [new WeatherTool()]);

        const answer = await agent.run('What is the weather in Alexandria?');
        console.log(answer);
    }
  } finally {
    prompt.close();
  }
}

main();