// Permutation Count
// Given a string, return the number of distinct permutations that can be formed from its characters.

// A permutation is any reordering of the characters in the string.
// Do not count duplicate permutations.
// If the string contains repeated characters, repeated arrangements should only be counted once.
// The string will contain only letters (A-Z, a-z).
// For example, given "abb", return 3 because there's three unique ways to arrange the letters: "abb", "bab", and "bba".

function countPermutations(str) {
  if (str.length < 2) return [str].length;
  // create a set to handle unique permutations
  const uniquePerms = new Set();

  // use a for loop
  for (let i = 0; i < str.length; i++) {
    // grab the individual letters
    const char = str[i];
    console.log(char);
    const remainingStr = str.slice(0, i) + str.slice(i + 1);
    console.log(remainingStr);

    // use a recursive loop to add char back to the remaining string
    for (const subPermutation of countPermutations(remainingStr)) {
      // add to the set
      uniquePerms.add(char + subPermutation);
    }
  }
  const permsArr = Array.from(uniquePerms);
  console.log(permsArr);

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
}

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
