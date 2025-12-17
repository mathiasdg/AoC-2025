import { Dial } from "./src/Dial"

let dial: Dial = new Dial(50, false)
await dial.readFromFile("input_01.txt")

console.log("==============================")
console.log("Het antwoord voor deel 1 is :: ")
console.log( dial.getZeroCount() )
console.log("==============================")

dial = new Dial(50, true)
await dial.readFromFile("input_01.txt")

console.log("==============================")
console.log("Het antwoord voor deel 2 is :: ")
console.log( dial.getZeroCount() )
console.log("==============================")