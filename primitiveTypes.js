/**
 * This file is responsible for explaine primitve data type and its methods
 * we will descuss types and its methods   
 * premitive : string , boolean , number , symbel , null , undefined , bigInt,
 * (single vlaue strore, immutable, share copy) 
 */

// ++++++++++++++ String

var mychai = "Green Tea" // this way to create string vairble

// console.log(mychai)
// console.log(mychai.length) // findout length of string
// console.log(mychai[3])  // indexing of 3 - > e

// concanet

var mychai1 = " green "
var mychai2 = "ginger"

let addChai = mychai1 +  " " + mychai2  
let secondwaytoConcat = mychai1.concat(" ", mychai, mychai2)

console.log(secondwaytoConcat)
console.log(secondwaytoConcat.at(-2)) // -> e work same as indexing but alos support negative
console.log(secondwaytoConcat[-5]) // -undefined , does not support negative indexing
console.log(secondwaytoConcat.charAt(4)) // n , does not support negative indexing
console.log(secondwaytoConcat.charAt(-4)) // -> "", return empty string
console.log(secondwaytoConcat.startsWith("")) // true, return boolean for setified 
console.log(mychai1.includes("g"))// true , return boolean value 
console.log(mychai.indexOf("r")) // 1, return index of charator start with 0
console.log(mychai1.trim()) // remove staringh and end spaces
console.log(mychai1.toLocaleLowerCase()) // convert to uppercase
console.log(mychai1.toLocaleLowerCase()) // convert to lower case 
console.log(mychai1.lastIndexOf("n")) // return last index of the charactor
// startTrim(), endTrim() , replace, replaceAll, explore more methods



// ++++++++++++++ Boolean

let isLoggedIn = true
let isAgeUnder18 = false

// ++++++++++++++ Number




