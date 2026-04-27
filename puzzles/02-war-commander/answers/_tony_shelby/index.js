import { readFileSync } from "fs";
// console .logged the raw byte to see if its in ASCII or utf16..
// const poem = readFileSync("puzzles/02-war-commander/02.poem.md")
// //   .replace(/\r/g, "") 
// //   .split("\n");
// console.log(poem);
const poem = readFileSync("puzzles/02-war-commander/02.poem.md", "utf8")
  .replace(/\r/g, "") 
  .split("\n");
console.log(poem);