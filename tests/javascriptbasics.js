console.log("hello world")

let a = 5
const b = "JavaScript Basics"
let c = 4.5
let d = true

console.log(typeof(a)) // number
console.log(typeof(b)) // string
console.log(typeof(c)) // number
console.log(typeof(d)) // boolean
//console.log(typeof(e)) // object

let marks = [10,20,30,40,50]
let sum = 0
for(let i=0; i<marks.length; i++) {
    sum += marks[i]
}
console.log("Sum of marks:", sum)