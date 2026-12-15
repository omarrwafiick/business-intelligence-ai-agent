# Business Intelligence Agent

A conversational AI-powered Business Analyst built with **Node.js, TypeScript, and OpenRouter**.

The agent helps entrepreneurs and business owners explore proposed business ideas, collect project information, identify missing details, and eventually evaluate business feasibility through structured analysis.

## Current Goal

Build a console-based conversational agent that understands business ideas and maintains structured project information throughout a conversation.

## Planned Features

- Conversational interaction with users.
- Project information collection and management.
- Identification of missing or conflicting information.
- Financial feasibility analysis.
- Market and competitor research.
- Operational analysis.
- Business risk assessment.
- Structured business feasibility reports.

## Development Roadmap

### Phase 1: Conversational Project Discovery (MVP)

- Maintain conversation history.
- Introduce a configurable system prompt.
- Create and update project information.
- Track assumptions and missing information.
- Support follow-up questions.

### Phase 2: Business Analysis

- Financial calculations.
- Break-even analysis.
- Profitability and ROI calculations.
- Business model evaluation.
- Risk assessment.

### Phase 3: External Business Intelligence

- Market research.
- Competitor analysis.
- Industry trends.

### Phase 4: Feasibility Reporting

- Generate structured business reports.
- Provide evidence-backed findings.
- Present recommendations and potential improvements.
- Support follow-up analysis.

## Technology Stack

- **Language:** TypeScript
- **Runtime:** Node.js
- **LLM Integration:** OpenRouter
- **Architecture:** Modular, tool-calling agent
- **Validation:** Zod
- **Database:** Redis

## Engineering Principles

- Keep business logic independent of the LLM.
- Use deterministic services for financial calculations.
- Validate all tool inputs.
- Distinguish verified information from assumptions and estimates.
- Keep the architecture modular and extensible.
- Prioritize reliability, maintainability, and testability.

## Getting Started

1. Clone the repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Configure environment variables:

   ```env
   OPENROUTER_API_KEY=your_api_key
   YOUR_SITE_URL=your_site_url
   YOUR_SITE_NAME=your_app_name
   ```

4. Start the application using your configured development script.

## Project Status

**Currently in development — Phase 1: Conversational Project Discovery.**