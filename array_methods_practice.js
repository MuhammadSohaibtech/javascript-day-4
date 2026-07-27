// ***************************Array syntax***************************
const arr1 = [1, 2, 3, 4, 5]
console.log(arr1)


// ***************************Array methods************************
// Push and Pop

 const myArr = ["Sohaib", "ali", "ahmed"]
 myArr.push("Muhammad")
 console.log(myArr);
 myArr.pop("Muhammad")
 console.log(myArr);

//  shift and unshift

const arr2 = [1, 2, 3, 4, 5, 6]
arr2.unshift(0)
console.log(arr2)
arr2.shift(0)
console.log(arr2)

// Includes and Index

const arr3 = [1, 2, 3, 4, 5, 6]
console.log(arr3.includes(4))
console.log(arr3.indexOf(6))

// Join

const arr3 = [1, 2, 3, 4, 5, 6]
const mArr = arr3.join()
console.log( arr3)
console.log(mArr)

// Slice and Splice

const fruits = ["Mango", "apple", "banana", "orange"]
const result = fruits.slice(1, 3)
console.log(result)
const result1 = fruits.splice(1, 3)
console.log(result1)

const movies = ["spiderman", "batman", "titanic"]
const myArr = fruits.concat(movies)        // concat
const myArr = [...fruits, ...movies]       // Spread
console.log(myArr)

// Flat

const arr5 = [1, 2, 3, [4, 5], 6, 7, [8, [9]]]
const newArry = arr5.flat(Infinity)
console.log(newArry)








 
 



