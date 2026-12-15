import { Agent } from "./core/agent/agent.js";
import { OpenRouterProvider } from "./services/openrouter.js";
import { ConsolePrompt } from "./UI/console/consolePrompt.js";

async function main() {
  // const prompt = new ConsolePrompt();
  // try {
  //   await prompt.print('App started...', "info");

  //   const callAgent = await prompt.ask<boolean>('//');

  //   if(callAgent){
  //       const provider = new OpenRouterProvider();
  //       const agent = new Agent(provider, []);

  //       const answer = await agent.run('//');
  //       console.log(answer);
  //   }
  // } finally {
  //   prompt.close();
  // }
}

main();