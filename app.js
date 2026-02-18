//write a custom function power (a,b) to calculate the value of a raised to b.

function power(a, b) {
  if (b < 0) {
    return 1 / power(a, -b);
  }
  var result = 1;
  for (let i = 0; i < b; i++) {
    result *= a;
  }
  return result;
}


//any year is entered through the keyboard write a function to determine whether the year is leap year or not 

function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        document.write("Leap Year");
    } else {
        document.write("Not a Leap Year");
    }
}
let year = parseInt(prompt("Enter a year:"));
alert(isLeapYear(year));



//is the lenght of the sides of a triangle are denoted by a,b and c then area of triangle is given by area s= (s-a)(s-b)(s-c) where s =(a-b-c)/2

var a = 5;
var b = 6;
var c = 7;
var s = (a + b + c) / 2;
var area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
console.log(area);


//write a function that receives marks received by a student in 3 subjects and return the average and percentage of these marks. there should be three functions one is the main function and other are for average and percentage call those function from main function and display the result in the main function

function calculateAverage(m1, m2, m3) {
    return (m1 + m2 + m3) / 3;
}
function calculatePercentage(m1, m2, m3) {
    var totalObtained = m1 + m2 + m3;
    var totalPossible = 300; 
    return (totalObtained / totalPossible) * 100;
}
function main(subject1, subject2, subject3) {
    var avg = calculateAverage(subject1, subject2, subject3);
    var percent = calculatePercentage(subject1, subject2, subject3);

    console.log("Marks Received: " + subject1 + ", " + subject2 + ", " + subject3);
    console.log("Average Marks: " + avg.toFixed(2));
    console.log("Percentage: " + percent.toFixed(2) + "%");
}

//you have learned the function index of code your own custom function that will perform the same functionality you can code for single character as of now

function customIndexOf(mainString, searchChar) {
  if (searchChar.length !== 1) {
    console.error("This function is designed for a single character search only.");
    return -1; 
  }
  for (let i = 0; i < mainString.length; i++) {
    if (mainString[i] === searchChar) {
      return i; 
    }
  }
  
  return -1;
}


//write a function to delete all vowels from sentence assume that the sentance is not 25 character long

function deleteVowelsFilter(sentence) {
  if (sentence.length > 25) {
    console.error("please read this application and give me gratuity");
    return sentence;
  } 
  var vowels = ['a', 'e', 'i', 'o', 'u'];
  var characters = sentence.split('');
  var stripped = characters.filter(character => 
    {
    return !vowels.includes(character.toLowerCase());
  });
 return stripped.join('');
}



//write a function with switch statement to count the number of occurrences of any two vowels in succession in a line of a text 

function isVowel(char) {
  switch (char) {
    case 'a':
    case 'e':
    case 'i':
    case 'o':
    case 'u':
      return true;
    default:
      return false;
  }
}
function countSuccessiveVowels(str) {
  var count = 0;
  var lowerStr = str.toLowerCase();
  for (let i = 0; i < lowerStr.length - 1; i++) {
    var currentChar = lowerStr[i];
    var nextChar = lowerStr[i + 1];
    if (isVowel(currentChar) && isVowel(nextChar)) {
      count++;
    }
  }

  return count;
}

//the distance between two cities in km is input through the keyboard write four function to convert and print this distance in meters feet inches and centimeters

function kmToMeters(kilometers) {
  return kilometers * 1000;
}
function kmToFeet(kilometers) {
    return kilometers * 3280.84;
}
function kmToInches(kilometers) {
  return kilometers * 39370.08;
}
function kmToCentimeters(kilometers) {
   return kilometers * 100000;
}


//write a program to calculate overtime pay of employees overtime pay at the rate of Rs.12.00 per hour for every hour worked above 40 hour assume that the employees do not work for frictinal part of an hour 

function calculateOvertimePay(hoursWorked) {
    var regularHoursLimit = 40;
    var overtimeRate = 12.00; 
    let overtimePay = 0;
    if (typeof hoursWorked !== 'number' || hoursWorked < 0 || !Number.isInteger(hoursWorked)) {
        console.error("Invalid input: hoursWorked must be a non-negative integer.");
        return 0;
    }
    if (hoursWorked > regularHoursLimit) {
        var overtimeHours = hoursWorked - regularHoursLimit;
        overtimePay = overtimeHours * overtimeRate;
    }
    
    return overtimePay;
}


//a cashier has currency notes of denomination 10, 50 and 100 if the amount to be withdrawn is input through the keyboard in hundreds find the total number of currency notes of each denomination the cashier will have to give to the withdrawn

function calculateNotes(inputInHundreds) {
    var totalAmount = inputInHundreds * 100;
    var notes100 = Math.floor(totalAmount / 100);
    var remainingAfter100 = totalAmount % 100;
    var notes50 = Math.floor(remainingAfter100 / 50);
    var remainingAfter50 = remainingAfter100 % 50;
    var notes10 = Math.floor(remainingAfter50 / 10);

    console.log("Notes of 100: " + notes100);
    console.log("Notes of 50: " + notes50);
    console.log("Notes of 10: " + notes10);
}

//-----------------------------------THE END---------------------------------------//