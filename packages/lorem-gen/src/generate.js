import { LoremIpsum } from "lorem-ipsum";

export function printLoremIpsumLines(lineCount = 50000) {
  const lorem = new LoremIpsum();
  for (let i = 0; i < lineCount; i++) {
    console.log(lorem.generateSentences(1));
  }
}

// Get the line count from command line argument (if provided)
const lineCount = process.argv[2] ? parseInt(process.argv[2]) : 50000;

printLoremIpsumLines(lineCount);

