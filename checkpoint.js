
//A- Warming Up (Fundamentals) 
    //1- sum of two lowest positive intergers.

function sumofmin(nombres) {
    const array = nombres.slice().sort((a, b) => a - b);
    return array[0] + array[1];
}
console.log(sumofmin([19, 5, 42, 2, 77]));

    //2- List Filtering

function filterlist(liste) {
    return liste.filter(element => typeof element === 'number');
}
console.log(filterlist([1, 2, 'a', 'b']));


//B- Algorithms
    // 1- Credit Card Mask
function maskify(cc) {
    return cc.slice(-4).padStart(cc.length, '#');
}
console.log(maskify("12345678923477575"));

    // 2- Find the next perfect square!


//C- Data Types
    //1- Remove First and Last Character
const removeChar = str => str.slice(1, -1);
console.log(removeChar("Hello"));

    //2- Convert a Number to a String!
   const numberToString = num => num.toString();
   console.log(numberToString(1234));

//D- Numbers
    // 1-Sum of the first nth term of Series
const SeriesSum = n => {
    let sum = 0;
    for (let i = 0; i < n; i++) sum += 1 / (1 + i * 3);
    return sum.toFixed(2);
}
console.log(SeriesSum(5));

    // 2- Beginner - Lost Without a Map
const maps = x => x.map(num => num * 2);
console.log(maps([1, 2, 3])); 


//E- Strings
    // 1- Do I get a bonus?
 const bonusTime = (salary, bonus) => `£${salary * (bonus ? 10 : 1)}`;
    console.log(bonusTime(10000, true));
    
    
    // 2- Abbreviate a Two Word Name
const abbrevName = name => name.split(' ').map(n => n[0].toUpperCase()).join('.');
console.log(abbrevName("john doe"));

//F- Arrays
    // 1- Counting sheep...
const countSheeps = s => s.filter(Boolean).length;
console.log(countSheeps([true, false, true, true]));

    // 2-Convert number to reversed array of digits 
const digits = n => n.toString().split('').map(Number).reverse();
console.log(digits(348597));


//G- Objects
    // 1- Make a function that does arithmetic!
function arithmetic(a, b, operator) {
    switch(operator) {
        case "add": return a + b;
        case "subtract": return a - b;
        case "multiply": return a * b;
        case "divide": return a / b;
    }
}
console.log(arithmetic(5, 2, "multiply"));


    // 2- FIXME: Get Full Name
class Person {
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  }
  
  getFullName = () => [this.firstName, this.lastName].filter(Boolean).join(' ');
}
const john = new Person('John', 'Doe');
console.log(john.getFullName());

//H-Basic Language Features
    // 1- Summation
const summation = n => n * (n + 1) / 2;
console.log(summation(5));

    // 2- Jenny's secret message
const greet = name => name === "Johnny" ? "Hello, my love!" : `Hello, ${name}!`;
console.log(greet("Johnny"));


//I- Conditional Statements (Control Flow)
    // 1- Find the capitals
const capitals = word => [...word].flatMap((c, i) => c === c.toUpperCase() ? i : []);
console.log(capitals("CodEWaRs"));


    // 2- Plural
const plural = n => n !== 1;
console.log(plural(0));


//J- Loops
    // 1- Sentence Smash
const smash = words => words.join(' ');
console.log(smash(['Hello', 'world', '!']));

    // 2- Double Char
const doubleChar = str => str.split('').map(c => c + c).join('');
console.log(doubleChar("abcd"));


//K- #Changing Gears
    // 1- Multiples of 3 or 5
const solution = n => {
    if (n < 0) return 0;
    let sum = 0;
    for (let i = 1; i < n; i++) 
        if (i % 3 === 0 || i % 5 === 0) sum += i;
    return sum;
};
console.log(solution(10));

    // 2- Find The Parity Outlier
const findOutlier = integers => {
    const evens = integers.filter(n => n % 2 === 0);
    const odds = integers.filter(n => n % 2 !== 0);
    return evens.length === 1 ? evens[0] : odds[0];
};
console.log(findOutlier([2, 4, 0, 100, 4, 11, 2602, 36]));











