# bin

This project contains a series of puzzles for you to solve.

## Puzzles

### Puzzle 01

The file `puzzles/01/01.data.bin` contains bytes that have been scrambled in a particular way. The scrambling method is described in `puzzles/01/01.story.md`, presented as a story with clues on how to unscramble the bytes back to their original form. When unscrambled correctly, the bytes should reveal readable English text.

Once you've figured out the solution, feel free to make a PR showing:

- The code you used to crack it
- A description of what you found while solving it

More puzzles will be added in the future.

---

## Solutions

### Puzzle 01 Solution

This solution decrypts the scrambled binary file by interpreting the story as mathematical instructions and categorizing bytes into three groups.

#### Algorithm Overview

The `.bin` file contains scrambled bytes. Each byte is categorized based on its mathematical properties into three groups, as referenced in the story:

**Three Groups:**
- **Amazigh** = Prime numbers (each one a law unto themselves)
- **Eve's Children** = Even numbers (wordplay on "Eve's" and even)
- **Meek** = All other numbers (remaining/leftover)

#### Decryption Steps

**1. Decrypt Amazigh (Prime Numbers)**
- Reverse the array of all prime bytes
- The story: "the first and the last exchanged their spirits, then the next pair turned inward"
- Result: reversed prime values

**2. Decrypt Eve (Even Numbers)**
- Calculate the shift from the most frequent byte (which represents scrambled space)
- Most frequent byte = 42 (ASCII space = 32)
- Shift = 42 - 32 = 10
- Decrypt: subtract 10 from each even byte
- Story confirms: smallest even byte is 20, and 20 / 2 = 10

**3. Decrypt Meek (Remaining Numbers)**
- Extract unique values, sort from smallest to largest
- Create a mirror mapping where smallest ↔ largest, 2nd smallest ↔ 2nd largest, etc.
- The story: "a mirror was raised the deepest became shallowest, shallowest became deepest"
- Decrypt: replace each value with its mirror equivalent

**4. Restore Original Order**
- While categorizing bytes, track their original positions
- After decrypting each group, place bytes back exactly where they came from
- Convert resulting bytes to ASCII characters

#### Code

```javascript
import { readFileSync } from "fs";

// Read the binary file
const bytes = Array.from(readFileSync("puzzles/01/01.data.bin"));

console.log(bytes);
console.log(bytes.length);

// Find the most frequent byte (scrambled space)
const frequency = {};
bytes.forEach(byte => {
  frequency[byte] = (frequency[byte] || 0) + 1;
});

const sorted = Object.entries(frequency).sort((a, b) => b[1] - a[1]);
const mostFrequentByte = Number(sorted[0][0]);

// Space in ASCII = 32, so calculate the shift applied to even numbers
const eveShift = mostFrequentByte - 32;
console.log(mostFrequentByte, eveShift);

// Prime number checker
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// Categorize bytes while preserving their original positions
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

// Decrypt Amazigh: reverse the array
function decryptAmazigh(values) {
  return [...values].reverse();
}

// Decrypt Eve: subtract the shift
function decryptEve(values) {
  return values.map(b => b - eveShift);
}

// Decrypt Meek: mirror unique values
function decryptMeek(values) {
  const uniqueSorted = [...new Set(values)].sort((a, b) => a - b);
  const reversed     = [...uniqueSorted].reverse();

  const mirror = {};
  uniqueSorted.forEach((val, i) => {
    mirror[val] = reversed[i];
  });

  return values.map(b => mirror[b]);
}

// Perform decryption on each group
const decryptedAmazigh = decryptAmazigh(amazigh.values);
const decryptedEve     = decryptEve(eve.values);
const decryptedMeek    = decryptMeek(meek.values);

// Restore bytes to their original positions
const result = new Array(bytes.length);

amazigh.indices.forEach((pos, i) => result[pos] = decryptedAmazigh[i]);
eve.indices.forEach((pos, i)     => result[pos] = decryptedEve[i]);
meek.indices.forEach((pos, i)    => result[pos] = decryptedMeek[i]);

// Convert bytes back to ASCII characters
const text = result.map(b => String.fromCharCode(b)).join("");
console.log(text);
```

#### Key Insights

- The most frequent byte in the file is the scrambled space character
- The story's poetic language encodes precise mathematical operations
- Preserving byte positions during decryption is critical to maintaining word order
- The three categories align with fundamental number theory concepts (primes, evens, composites)
