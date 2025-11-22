const TourismAgent = require('./agents/TourismAgent');

const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("Welcome to the Tourism Assistant!");

rl.question("How can I assist you today? ", async (input) => {
  const agent = new TourismAgent();
  const response = await agent.handleInput(input);
  console.log(response);
  rl.close();
});