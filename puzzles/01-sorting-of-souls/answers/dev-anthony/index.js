import { readFileSync } from "fs";
// The .bin file contains scrambled bytes...each byte is just a number... and im going with this mindset
//because thats how the computer system works...which everway...
// heres my decryption steps
// The story introduces 3 kinds of people when it said "Then the sorting came"... amazigh, eves children, and the Meek and blah blah blah....
// These represent 3 groups of byte numbers based on the mathematical nature of numbers and their types....
//
//   each one a law unto himself.... Amazigh = prime numbers
//    primes are only divisible by themselves...and the story said.."a law unto themselves"
//
//      Eve's children = EVEN numbers
//    this is just wordplay.. aand also after i  console.logged the eve group i observed the numbers and saw it was even
// ..thats how i came to my conclusion sha...its not that i agreed it was just a word play from the start..lol.
//
//   the rest remained = Meek = everything left ..the rest of the numbers that are not even or prime...
//
//


// then for figuring out how to decrypt each grounp...for the amazigh group...the story said...
// "the first and the last exchanged their spirits,
//  then the next pair turned inward, each trading their essence"
// first swaps with last. second swaps with second to last. keep going inward.
// ..i googled and the meaning and it said to reverse sm..so i reversed the array for the amazih.


// then for eve
// i noticed byte 42 was showing up way more than anything else in the file.
// in any english text, space is always the most frequent character.
// space in ASCII = 32. so 42 must be a scrambled space...so..
// 42 - 32 = 10. which means..u probably  added 10 to every eve byte.
// to undo that i just subtract 10...but i wasnt satisfied...so i went and read the eve story 10times more..lol..u might not belive me..
//whichever way,..
//
// the story backs this up by saying
// "swelling each by the measure of the first" the smallest eve byte is 20 when u log it out..
//if the least of the entirety is 20, then the Seed of the smallest is 2.."the smallest divisible"...i got it out of google..the rule and what it means and all...
// the text states the "least of her children" (the smallest) is 20...as we established, the seed is the fundamental essence of that number...and also
//the text says the first stirred, and from that stirring, every child is swelled by the measure of the first..in this context, the "first" refers to the first digit of the smallest child...
// the first digit of 20 is 2.
// the "Measure" is 2.
//"Eve's Brood" allegories, the "First" is half of the "Least" (the Mother/Child split).
// if the Least is 20, and the "Measure of the First" is the act of splitting the seed..and
// "the first" could mean the first eve byte in the sequence, not the minimum...
// to cut the long story short
// seed of the smallest = smallest prime factor of 20 = 2
// measure of the first = 2
// swelling by the measure =  multiplied each original byte by 2
// to undo i just divide by 2...bah blah blah..
// The divide by 2 is part of how we derived the number 10 from the story (20 / 2 = 10),
// but the actual decryption operation is subtract 10. ...because i tried all mathematical operations and only subtraction worked...same way i did with the ASCII stuff..
//
//
// so finally for the rest of them
// "their voids were gathered and ordered from least to greatest...
//  a mirror was raised the deepest became shallowest, shallowest became deepest".so..i
// took all the unique meek values, sort them smallest to largest,
// then flip smallest maps to largest, second smallest maps to second largest.
// build a lookup table from that and swap every value through it...just like you looking your self in a mirror directly
//
//
// to finalize it...
// when we split bytes into groups we also saved their original positions so that we dont misplace the order in which it came in..for example...so that we dont get "ate he the food"...instaed of "he ate the food"..lol
// after decrypting each group we put every byte back exactly where it came from.



const bytes = Array.from(readFileSync("puzzles/01-sorting-of-souls/01.data.bin"));


console.log(bytes);
console.log(bytes.length);


const frequency = {};
bytes.forEach(byte => {
  frequency[byte] = (frequency[byte] || 0) + 1;
});
//the most common byte is a scrambled space
const sorted = Object.entries(frequency).sort((a, b) => b[1] - a[1]);
const mostFrequentByte = Number(sorted[0][0]);

// space in ASCII = 32..i used its difference
const eveShift = mostFrequentByte - 32;
console.log( mostFrequentByte, eveShift);


//to get the prime numbers and all..i used google for this...google gemini
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// we save values and positions so we can put bytes back in the right place later...as i said before
const amazigh = { values: [], indices: [] };
const eve  = { values: [], indices: [] };
const meek = { values: [], indices: [] };

bytes.forEach((byte, index) => {
  if (isPrime(byte)) {
    amazigh.values.push(byte);
    amazigh.indices.push(index);
  } else if (byte % 2 === 0) {
    eve.values.push(byte);
    eve.indices.push(index);
  } else {
    meek.values.push(byte);
    meek.indices.push(index);
  }
});


//  decrypt amazih — reverse the array
// "the first and the last exchanged their spirits, then the next pair turned inward"
function decryptAmazigh(values) {
  return [...values].reverse();
}


// decrypt eve.. subtract the shift
// you added 10 to every eve byte. to undo that i subtracted 10.
// shift was calculated above from the most frequent byte 42 minus space 32.
// story also confirms.. smallest eve byte is 20, seed of 20 (smallest prime factor) = 2, 20/2 = 10.
function decryptEve(values) {
  return values.map(b => b - eveShift);
}


// decrypt the rest.. mirror unique values
// "voids ordered from least to greatest... mirror raised... deepest became shallowest"
// sort the unique meek values. then map smallest↔largest, second↔second-to-last, etc...
function decryptMeek(values) {
  const uniqueSorted = [...new Set(values)].sort((a, b) => a - b);
  const reversed     = [...uniqueSorted].reverse();

  //each value maps to its mirror
  const mirror = {};
  uniqueSorted.forEach((val, i) => {
    mirror[val] = reversed[i];
  });

  return values.map(b => mirror[b]);
}
const decryptedAmazigh = decryptAmazigh(amazigh.values);
const decryptedEve     = decryptEve(eve.values);
const decryptedMeek    = decryptMeek(meek.values);
// put each decrypted byte back exactly where it came from in the original file
const result = new Array(bytes.length);

amazigh.indices.forEach((pos, i) => result[pos] = decryptedAmazigh[i]);
eve.indices.forEach((pos, i)     => result[pos] = decryptedEve[i]);
meek.indices.forEach((pos, i)    => result[pos] = decryptedMeek[i]);
// string.fromCharCode() turns each number back into its ASCII character
const text = result.map(b => String.fromCharCode(b)).join("");
console.log(text);
