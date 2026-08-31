// let num = 231;
// let num2 = new Number(231);
// let num3 = new Number(231);

// console.log(num == num2);       // true -> pehle typecasting hoge num2 ki and compare both so both are equal
// console.log(num2 == num3);      // false -> heap me store and dono alag alag address pr store hoge

// let num = 231.64;
// console.log(num.toFixed(1));      // 231.6 Number of digits after the decimal point. Must be in the range 0 - 20, inclusive.
// console.log(num.toPrecision(3));  // 232 Returns a string containing a number represented either in exponential or fixed-point notation with a specified number of digits
// console.log(num.toString());      // 231.64 Specifies a radix for converting numeric values to strings. This value is only used for numbers.
// console.log(num.toExponential(2));   // 2.32e+2 Number of digits after the decimal point. Must be in the range 0 - 20, inclusive.   

// math 
// console.log(Math.E);                //  2.718281828459045
// console.log(Math.LN10);             // 2.302585092994046
// console.log(Math.LOG10E);           // 0.4342944819032518
// console.log(Math.PI);               // 3.141592653589793
// console.log(Math.SQRT2);            // 1.4142135623730951

// console.log(Math.random());      // 0 <= n < 1 
// console.log((Math.random()*10)+1);   // 1 to 10

// floor function -> it gives the integer part only , it give one smaller value in number eg. 2.65 -> 2, -2.54 -> -3
// ceil function -> it gives the integer part only , it give one bigger value in number eg. 2.65 -> 3, -2.54 -> -2

// console.log(Math.floor(2.65));
// console.log(Math.floor(-2.54));
// console.log(Math.ceil(2.65));
// console.log(Math.ceil(-2.65));

// console.log(Math.floor((Math.random()*(max-min+1))+min));     -> method to generate number in range of min to max

// console.log(Math.floor((Math.random()*(6-1+1))+1));         // 1 to 6

// math.random function ka use OTP generate krne ke liye nahi krte 
// kyuki ye real me random number generate nahi krta system clock pr apna kuch algorithm lga kr generate kr deta h
// isliye isko guess krna hacker ke liye asaan ho jata h
//iska use bss games bnane ya phir chote kam me kr skte hain.