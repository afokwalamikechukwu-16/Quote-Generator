// Variables

let btn = document.querySelector('#new-quote');
let quote = document.querySelector('.quote');
let person = document.querySelector('.person');

const quotes = [{
  quote: "Believe you can and you're halfway there.",
  person: `Theodore Roosevelt `
}, {
  quote: "Opportunities don't happen, you create them.",
  person: `Chris Grosser  `
}, {
  quote: "Keep your face always toward the sunshine, and shadows will fall behind you.",
  person: `Helen Keller  `
}, {
  quote: "It is never too late to be what you might have been.",
  person: `George Eliot `
}, {
  quote: "The future belongs to those who believe in the beauty of their dreams.",
  person: `Eleanor Roosevelt  `
}, {
  quote: "If you can dream it, you can do it.",
  person: `Walt Disney  `
}, {
  quote: "Everybody should learn to program a computer because it teaches you how to think.",
  person: `Steve Jobs  `
}, {
  quote: "Failure is not the opposite of success; it is a stepping stone towards it.",
  person: `Sundar Pichai  `
}, {
  quote: "A dream doesn't become reality through magic; it takes sweat, determination and hard work.",
  person: `James Clear `
}, {
  quote: "Your most unhappy customers are your greatest source of learning.",
  person: `Bill Gates `
},];

btn.addEventListener('click', function(){

  let random = Math.floor(Math.random() * quotes.length);

  quote.innerText = quotes[random].quote;
  person.innerText = quotes[random].person;
})