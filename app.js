//Exercise 1

const foods = []
console.log("Exercise 1 Result: ", foods)

console.log("==========")

//Exercise 2

foods.push("pizza","cheeseburger")
console.log("Exercise 2 Result: ",foods)

console.log("==========")

//Exercise 3

foods.unshift("taco")
console.log("Exercise 3 Result: ", foods)

console.log("==========")

//Exercise 4

const favFood = foods[1]
console.log("Exercise 4 Result: ",favFood)

console.log("==========")


//Exercise 5

foods.splice(2,0,"tofu")
console.log("Exercise 5 Result: ",foods)

console.log("==========")


//Exercise 6

foods.splice(1,1,"sushi","cupcake")
console.log("Exercise 6 Result: ", foods)

console.log("==========")

//Exercise 7

const yummy = foods.slice(1,3)
console.log("Exercise 7 Result: ", yummy)

console.log("==========")


//Exercise 8

const soyIdx = foods.indexOf("tofu")
console.log("Exercise 8 Result: ", soyIdx)

console.log("==========")


//Exercise 9

const allFoods = foods.join(" -> ")
console.log("Exercise 9 Result: ", allFoods)

console.log("==========")

//Exercise 10

const hasSoup = foods.includes("soup")
console.log("Exercise 10 Result: ", hasSoup)

console.log("==========")


//Exercise 11 

const nums = [100, 5, 23, 15, 21, 72, 9, 45, 66, 7, 81, 90]
const odds = []
nums.forEach(oddNumber => {
    if(oddNumber % 2 == 1 ){
    odds.push(oddNumber)
    } 
})

console.log("Exercise 11 Result: ", odds)

console.log("==========")

//Exercise 12

const fizz = []
const buzz = []
const fizzbuzz = []

for (const num of nums){
    if (num % 3 === 0 && num % 5=== 0)
        fizzbuzz.push(num)
    else if (num % 3 === 0){
        fizz.push(num)
    }
    else if (num % 5 === 0){
        buzz.push(num)
    } 
}
console.log("Exercise 12 Result: ")
console.log(" Fizz: ", fizz)
console.log(" Buzz: ", buzz)
console.log(" FizzBuzz: ", fizzbuzz)

console.log("==========")

//Exercise 13

const numArrays = [
	[100, 5, 23],
	[15, 21, 72, 9],
	[45, 66],
	[7, 81, 90]
]
const numList = numArrays[3]
console.log('Exercise 13 result:', numList)


console.log("==========")


//Exercise 14

const num1 = numArrays[2][1]
console.log("Exercise 14 Result: ", num1)

console.log("==========")


//Exercise 15

let total = 0
numArrays.forEach(num2 => {
    num2.forEach(num3 => {
        total += num3
    })
})

console.log("Exercise 15 Result:\n ", total)