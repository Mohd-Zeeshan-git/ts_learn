function greet(name: string): string {
    return `Hello, ${name}!`;
}

console.log(greet("World"));

// type inference
let id = 10;
// id = "20"; // this should be allowed since id is a number
id = 20;
console.log(id);

// type annotation
let num: number = 42;
num = num + 8;
console.log(`The answer is ${num}.`);