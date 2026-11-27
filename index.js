
// TODO 1: Create a function called multiply that takes 3 parameters
function multiply(num1, num2, num3) {
    return num1 * num2 * num3;
}

console.log("Multiplication:", multiply(2, 4, 5));


// TODO 2: Create a function expression called convertToSeconds
const convertToSeconds = function(minutes) {
    return minutes * 60;
};

console.log("Seconds:", convertToSeconds(5));


// TODO 3: Create a function called fahrenheitToCelsius
function fahrenheitToCelsius(temperature) {
    return (temperature - 32) * 5 / 9;
}

console.log("Celsius:", fahrenheitToCelsius(68));


// TODO 4: Create a function that reverses a string
function reverseString(text) {
    return text.split("").reverse().join("");
}

console.log("Reversed:", reverseString("JavaScript"));


// TODO 5: Create a function that counts vowels
function countVowels(sentence) {
    const vowels = "aeiou";
    let count = 0;

    for (let letter of sentence.toLowerCase()) {
        if (vowels.includes(letter)) {
            count++;
        }
    }

    return count;
}

console.log("Vowels:", countVowels("Javascript"));


// TODO 6: Create an isPrime function
function isPrime(number) {
    if (number <= 1) {
        return false;
    }

    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            return false;
        }
    }

    return true;
}

// Test with 4 different numbers
console.log("Is 7 prime?", isPrime(7));
console.log("Is 10 prime?", isPrime(10));
console.log("Is 13 prime?", isPrime(13));
console.log("Is 15 prime?", isPrime(15));
