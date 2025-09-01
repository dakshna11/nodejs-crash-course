(function(message){
    const hero = "batman"
    console.log(message, hero);
})('Hello');

(function logHero(message) {
    const hero = "superman";
    console.log(message, hero);
})('Hey');

// Immediately Invoked Function Expression - iife

// Each loaded module in Node.js is wrapped with an IIFE that provide private scoping of code
// IIFE allows you to repeat function names or variables without any conflicts