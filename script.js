// Problem 1. Write a custom function power ( a, b ), to calculate the value of a raised to b.

let a = +prompt("Enter the base number (a):");
let b = +prompt("Enter the exponent (b):");
function power(a, b) {
    return Math.pow(a, b);
}
let result = power(a, b);
document.write(`${a} raised to the power of ${b} is: ${result}<br><br>`);


// Problem 2. Any year is entered through the keyboard. Write a function to determine whether the year is a leap year or not. 
// Leap years ..., 2012, 2016, 2020, … 

let year = +prompt("Enter a year:");
function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        return true;
    } else {
        return false;
    }
}

if (isLeapYear(year)) {
    document.write(`${year} is a leap year.`);
} else {
    document.write(`${year} is not a leap year.<br><br>`);
}



// Problem 3. If the lengths of the sides of a triangle are denoted by a, b, and c, then area of triangle is given by 
// area = S(S − a)(S − b)(S − c) 
// where, S = ( a + b + c ) / 2 
// Calculate area of triangle using 2 functions 

let sideA = +prompt("Enter the length of side a:");
let sideB = +prompt("Enter the length of side b:");
let sideC = +prompt("Enter the length of side c:");
function calculateS(a, b, c) {
    return (a + b + c) / 2;
}
function calculateArea(a, b, c) {
    let S = calculateS(a, b, c);
    return Math.sqrt(S * (S - a) * (S - b) * (S - c));
}
let area = calculateArea(sideA, sideB, sideC);
document.write(`The area of the triangle with sides ${sideA}, ${sideB}, and ${sideC} is: ${area.toFixed(2)}<br><br>`);



//Problem 4. Write a function that receives marks received by a student in 3 subjects and returns the average and percentage of these 
// marks. there should be 3 functions one is the mainFunction and other are for average and percentage. Call those functions 
// from mainFunction and display result in mainFunction.

function calculateAverage(marks1, marks2, marks3) {
    return (marks1 + marks2 + marks3) / 3;
}
function calculatePercentage(marks1, marks2, marks3) {
    let totalMarks = marks1 + marks2 + marks3;
    let percentage = (totalMarks / 300) * 100;
    return percentage;
}
function mainFunction() {
    let marks1 = +prompt("Enter marks for subject 1:");
    let marks2 = +prompt("Enter marks for subject 2:");
    let marks3 = +prompt("Enter marks for subject 3:");
    let average = calculateAverage(marks1, marks2, marks3);
    let percentage = calculatePercentage(marks1, marks2, marks3);
    document.write(`Average Marks: ${average.toFixed(2)}<br>`);
    document.write(`Percentage: ${percentage.toFixed(2)}%<br><br>`);
}
mainFunction();


// Problem 5. You have learned the function indexOf. Code your own custom function that will perform the same functionality. You can code 
// for single character as of now.

function customIndexOf(str, char) {
    for (let i = 0; i < str.length; i++) {
        if (str[i] === char) {
            return i;
        }
    }
    return -1; // Return -1 if character is not found
}
let inputString = prompt("Enter a string:");
let inputChar = prompt("Enter a character to find its index:");
let index = customIndexOf(inputString, inputChar);
if (index !== -1) {
    document.write(`The index of '${inputChar}' in the string "${inputString}" is: ${index}<br><br>`);
}   else {
    document.write(`Character '${inputChar}' not found in the string "${inputString}".<br><br>`);
}       



// Problem 6. Write a function to delete all vowels from a sentence. Assume that the sentence is not more
//  than 25 characters long. 

function deleteVowels(sentence) {
    let result = "";    
    for (let i = 0; i < sentence.length; i++) {
        let char = sentence[i].toLowerCase();
        if (char !== 'a' && char !== 'e' && char !== 'i' && char !== 'o' && char !== 'u') {
            result += sentence[i];
        }
    }
    return result;
}
let inputSentence = prompt("Enter a sentence (max 25 characters):");
if (inputSentence.length > 25) {
    document.write("Please enter a sentence that is not more than 25 characters long.<br><br>");
}   else {
    let modifiedSentence = deleteVowels(inputSentence);
    document.write(`Original Sentence: ${inputSentence}<br>`);
    document.write(`Sentence without vowels: ${modifiedSentence}<br><br>`);
}   



// Problem 7. Write a function with switch statement to count the number of occurrences of any two vowels in succession 
// in a line of text. For example, in the sentence “Pleases read this application and give me gratuity” Such 
// occurrences are ea, ea, ui.

function countVowelPairs(text) {        
    let count = 0;
    let vowels = ['a', 'e', 'i', 'o', 'u']; 
    for (let i = 0; i < text.length - 1; i++) {
        let char1 = text[i].toLowerCase();
        let char2 = text[i + 1].toLowerCase();
        if (vowels.includes(char1) && vowels.includes(char2)) {
            count++;
        }       
    }
    return count;
}   
let inputText = prompt("Enter a line of text:");
let vowelPairCount = countVowelPairs(inputText);
document.write(`The number of occurrences of two vowels in succession in the text is: ${vowelPairCount}<br><br>`);



// Problem 8. The distance between two cities (in km.) is input through the keyboard. Write four functions to convert 
// and print this distance in meters, feet, inches and centimeters.

let distanceKm = +prompt("Enter the distance between two cities in kilometers:");
function convertToMeters(km) {
    return km * 1000;
}   
function convertToFeet(km) {
    return km * 3280.84;
}
function convertToInches(km) {
    return km * 39370.1;
}   
function convertToCentimeters(km) {
    return km * 100000;
}
let distanceMeters = convertToMeters(distanceKm);
let distanceFeet = convertToFeet(distanceKm);
let distanceInches = convertToInches(distanceKm);
let distanceCentimeters = convertToCentimeters(distanceKm);
document.write(`Distance in meters: ${distanceMeters} m<br>`);
document.write(`Distance in feet: ${distanceFeet} ft<br>`);
document.write(`Distance in inches: ${distanceInches} in<br>`);
document.write(`Distance in centimeters: ${distanceCentimeters} cm<br><br>`);



// Problem 9. Write a program to calculate overtime pay of employees. Overtime is paid at the rate of Rs. 12.00 per
//  hour for every hour worked above 40 hours. Assume that employees do not work for fractional part of an hour. 

let hoursWorked = +prompt("Enter the number of hours worked:");
function calculateOvertimePay(hours) {
    let overtimeRate = 12.00;
    if (hours > 40) {
        let overtimeHours = hours - 40;
        return overtimeHours * overtimeRate;
    } else {
        return 0; // No overtime pay if hours are 40 or less
    }
}
let overtimePay = calculateOvertimePay(hoursWorked);
document.write(`Overtime pay for ${hoursWorked} hours worked is: Rs. ${overtimePay.toFixed(2)}<br><br>`);



// Problem 10. A cashier has currency notes of denominations 10, 50 and 100. If the amount to be withdrawn 
// is input through the keyboard in hundreds, find the total number of currency notes of each denomination the cashier
//  will have to give to the withdrawer.

let amount = +prompt("Enter the amount to be withdrawn (in hundreds):");
function calculateCurrencyNotes(amount) {
    let notes100 = Math.floor(amount / 100);    
    let remainingAmount = amount % 100;
    let notes50 = Math.floor(remainingAmount / 50);
    remainingAmount = remainingAmount % 50;
    let notes10 = Math.floor(remainingAmount / 10);
    return {
        notes100: notes100,
        notes50: notes50,
        notes10: notes10
    };
}       
let currencyNotes = calculateCurrencyNotes(amount);
document.write(`To withdraw Rs. ${amount}, the cashier will give:<br>`);
document.write(`100 Rs. notes: ${currencyNotes.notes100}<br>`);
document.write(`50 Rs. notes: ${currencyNotes.notes50}<br>`);
document.write(`10 Rs. notes: ${currencyNotes.notes10}<br><br>`);