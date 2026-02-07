let subs: number | string = 10;
subs = "20";
console.log(`Subscribers: ${subs}`);

let apiRequestStatus: "success" | "error" | "pending" = "success";
apiRequestStatus = "pending";
console.log(`API Request Status: ${apiRequestStatus}`);

// Using 'any' type
let data: any = 42;
console.log(`Data is: ${data}`);
data = "Now I'm a string";
console.log(`Data is: ${data}`);
data = { key: "value" };
console.log(`Data is: ${JSON.stringify(data)}`);

// Using 'unknown' type
let userInput: unknown;
userInput = "A string input";
console.log(`User Input: ${userInput}`);
userInput = 100;
console.log(`User Input: ${userInput}`);

const orders = ['order1', 'order2', 'order3'];
// let currentOder;
let currentOder: string | undefined;
for (const order of orders) {
    if (order === 'order2') {
        currentOder = order;
    }
}
console.log(`Current Order: ${currentOder}`);
