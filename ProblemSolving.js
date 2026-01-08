// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.

function reverseString(str) {
  const result = str.split("").reverse().join("");
  return result;
}
console.log(reverseString("edcRf"));

// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

function countVowels(str) {
  let count = 0;
  for (const char of str.toLowerCase()) {
    if ("aeiou".includes(char)) {
      count++;
    }
  }
  return count;
}

console.log(countVowels("Programing"));

// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).

function isPalindrome(str) {
  const reverseStr = str.split("").reverse().join("");
  return str === reverseStr ? "This is Palindrome" : "This is not a Palindrome";
}

console.log(isPalindrome("madam"));

// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.

function findMax(array) {
  return Math.max(...array);
}

console.log(findMax([1, 4, 5, 6, 7, 9]));

// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.

function removeDuplicates(array) {
  const result = [];
  for (const num of array) {
    if (!result.includes(num)) {
      result.push(num);
    }
  }
  return result;
}

console.log(removeDuplicates([1, 2, 2, 3, 5, 6, 5, 44, 4, 5]));

// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.

function sumOfArray(array) {
  const result = array.reduce((acc, curr) => acc + curr, 0);
  return result;
}

console.log(sumOfArray([1, 2, 3, 4]));

// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.

function findEvenNumber(array) {
  const result = array.filter((num) => num % 2 === 0);
  return result;
}

console.log(findEvenNumber([1, 2, 3, 4, 5, 6, 7]));

// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.

function capitalizeWord(str) {
  const result = str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  return result;
}
console.log(capitalizeWord("hello world"));

// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.

//5x4x3x2x1

function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result = result * i; // multiply result by i each time
  }
  return result;
}

console.log(factorial(5));

// Problem 10: PingPong Challenge
// Write a function that prints numbers from 1 to 20.
// For multiples of 3, print "Ping"
// For multiples of 5, print "Pong"
// For multiples of both 3 and 5, print "PingPong"
// If the number is not a multiple of 3 or 5, print the number itself

function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}

pingPong();
