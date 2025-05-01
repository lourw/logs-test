import { LoremIpsum } from "lorem-ipsum";

export function loremGen(): string {
  return "lorem-gen";
}

export function printLoremIpsumLines(lineCount = 50000) {
  const lorem = new LoremIpsum();
  for (let i = 0; i < lineCount; i++) {
    console.log(lorem.generateSentences(1));
  }
}
