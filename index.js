// function countPermutations(str) {
//  if (str.length < 2) return [str].length;
// create a set to handle unique permutations
//  const uniquePerms = new Set();

// use a for loop
//  for (let i = 0; i < str.length; i++) {
// grab the individual letters
//      const char = str[i];
//      console.log(char);
//      const remainingStr = str.slice(0,i) + str.slice(i + 1);
//      console.log(remainingStr)

// use a recursive loop to add char back to the remaining string
//      for (const subPerm of countPermutations(remainingStr)) {
// add to the set
//        uniquePerms.add(char + subPerm)
//      }
//  }
//      const permsArr = Array.from(uniquePerms)
//      console.log(permsArr.length)

// console.log("Original string: ",str)
// let permutations = 0;
//  const arr = str.split("");
//  console.log("String into arr: ", arr)
// Given a string, return the number of distinct permutations that can be formed from its characters.
// loop through arr
// arr.forEach((x,counter) => {
//  console.log(x, counter)
//  arr.forEach((i, counter) => {
//    console.log(i, counter)
//    if (x[i] == i ) {
//      permutations++
//console.log(i)
//    }
//  })
//})
// console.log(permutations)
// return str;
// }

// function getUniquePermutations(str) {
//  if (str.length < 2) return [str];

//  let uniquePerms = new Set(); // Use Set to automatically handle duplicates

//  for (let i = 0; i < str.length; i++) {
//    const char = str[i];
//    const remainingStr = str.slice(0, i) + str.slice(i + 1);

//    for (const subPermutation of getUniquePermutations(remainingStr)) {
//      uniquePerms.add(char + subPermutation);
//    }
//  }
//  return Array.from(uniquePerms); // Convert Set back to Array
// }

// console.log(getUniquePermutations("aab")); // ['aab', 'aba', 'baa']

// function countPermutations(str) {
//  let uniquePerms = new Set();
//  console.log(uniquePerms)
//  for (let i = 0; i < str.length; i++) {
//    const char = str[i];
//    const remainingStr = str.slice(0, i) + str.slice(i + 1)

//    for (const subPerm of countPermutations(remainingStr)) {
//      uniquePerms.add(char + subPerm);
//      console.log(char + subPerm)
//    }
//  }

//  const test = Array.from(uniquePerms)
//  console.log(test)
// }

// dont count each permutation, this could blow up
// factorial helper

function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

function countPermutations(str) {
  const counts = new Map();

  // count each character
  for (const char of str) {
    counts.set(char, (counts.get(char) || 0) + 1);
  }

  // total permutations
  let total = factorial(str.length);

  // Divide by factorials of repeated characters
  for (const count of counts.values()) {
    total /= factorial(count);
  }

  return total;
}
