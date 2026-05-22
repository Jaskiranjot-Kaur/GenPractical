# GenPractical

GenPractical is a VS Code extension that helps generate college practical content from your input and code context.

## Features

- Adds command: **GenPractical: Generate Practical (DOCX)**
- Collects practical details:
  - Subject
  - Experiment number
  - Aim/topic
  - Code context (selected code/full file/manual path in flow)
  - Output text
- Generates (via Gemini API):
  - Theory (optional AI/manual/skip)
  - Conclusion (optional AI/manual/skip)
  - Viva questions
- Opens a generated preview document in VS Code (Markdown preview text document).

> Note: The current implementation generates and shows a preview document. DOCX file export is planned but not completed yet.

## Requirements

- Visual Studio Code `^1.118.0`
- Node.js and npm (for development)
- A Gemini API key

## Setup (Developer)

1. Install dependencies:

   ```bash
   npm ci
   ```

2. Create `/src/config.ts` (this file is gitignored) and export:
   - `GEMINI_API_KEY`
   - `GEMINI_MODEL`

   Example shape:
   ```ts
   export const GEMINI_API_KEY = "your-api-key";
   export const GEMINI_MODEL = "your-model-name";
   ```

3. Compile:

   ```bash
   npm run compile
   ```

4. Launch extension host (press `F5` in VS Code).

## Usage

1. Open Command Palette (`Ctrl/Cmd + Shift + P`)
2. Run: **GenPractical: Generate Practical (DOCX)**
3. Fill in prompts
4. Review generated output in the opened preview document

## Available Scripts

- `npm run compile` — TypeScript build
- `npm run watch` — TypeScript watch mode
- `npm run lint` — ESLint on `src`
- `npm test` — Runs pretest (`compile + lint`) and extension tests

## Known Issues

- `src/config.ts` is required locally and not committed.
- DOCX output is not yet wired in runtime flow (preview output is available).

## Release Notes

See [`CHANGELOG.md`](./CHANGELOG.md).
