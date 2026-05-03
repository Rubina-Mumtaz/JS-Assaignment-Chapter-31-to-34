//  Date Method Chapter 31 to 34

// --- Q1: Current Date and Time ---

var now = new Date();
document.write("<h3>Question 1</h3>" + now + "<br>");

// --- Q2: Current Month in Words ---

var monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
alert("Current month: " + monthNames[now.getMonth()]);

// --- Q3: First 3 Letters of Current Day ---

var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
alert("Today is " + dayNames[now.getDay()]);

// --- Q4: Check for Fun Day (Saturday/Sunday) ---

var currentDay = now.getDay();
if (currentDay === 0 || currentDay === 6) {
    document.write("<h3>Question 4</h3>It's Fun day<br>");
}

// --- Q5: First Fifteen or Last Days ---

if (now.getDate() < 16) {
    document.write("<h3>Question 5</h3>First fifteen days of the month<br>");
} else {
    document.write("<h3>Question 5</h3>Last days of the month<br>");
}

// --- Q6: Minutes since Jan 1, 1970 ---

var msSince1970 = now.getTime();
var minsSince1970 = msSince1970 / (1000 * 60);
document.write("<h3>Question 6</h3>Current Date: " + now + "<br>");
document.write("Elapsed milliseconds since January 1, 1970: " + msSince1970 + "<br>");
document.write("Elapsed minutes since January 1, 1970: " + minsSince1970 + "<br>");

// --- Q7: AM or PM Check ---

var hours = now.getHours();
if (hours < 12) {
    alert("It's AM");
} else {
    alert("It's PM");
}

// --- Q8: Later Date (Dec 31, 2020) ---

var laterDate = new Date("December 31, 2020");
document.write("<h3>Question 8</h3>Later date: " + laterDate + "<br>");

// --- Q9: Days since 1st Ramadan (June 18, 2015) ---

var ramadanDate = new Date("June 18, 2015");
var diffInMs = now.getTime() - ramadanDate.getTime();
var daysPassed = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
alert(daysPassed + " days have passed since 1st Ramadan, 2015");

// --- Q10: Seconds since beginning of 2015 ---

var start2015 = new Date("January 1, 2015");
var secondsPassed = Math.floor((now.getTime() - start2015.getTime()) / 1000);
document.write("<h3>Question 10</h3>On reference date " + now + ", " + secondsPassed + " seconds had passed since beginning of 2015<br>");

// --- Q11: One Hour Ahead ---

var date11 = new Date();
var currentHours = date11.getHours();
document.write("<h3>Question 11</h3>current date: " + date11 + "<br>");
date11.setHours(currentHours - 1); // 1 hour ago setting
document.write("1 hour ago, it was " + date11 + "<br>");

// --- Q12: 100 Years Back ---

var date12 = new Date();
alert("Current date: " + date12);
date12.setFullYear(date12.getFullYear() - 100);
alert("100 years back, it was " + date12);

// --- Q13: Birth Year Calculator ---

var age = prompt("Please enter your age:");
var birthYear = new Date().getFullYear() - age;
document.write("<h3>Question 13</h3>Your age is " + age + "<br>Your birth year is " + birthYear + "<br>");

// --- Q14: K-Electric Bill ---

var customerName = "ABC Customer";
var currentMonthBill = monthNames[now.getMonth()];
var units = 410;
var chargesPerUnit = 16;
var lateSurcharge = 350;

var netAmount = units * chargesPerUnit;
var grossAmount = netAmount + lateSurcharge;

document.write("<h3>K-Electric Bill</h3>");
document.write("Customer Name: <b>" + customerName + "</b><br>");
document.write("Month: <b>" + currentMonthBill + "</b><br>");
document.write("Number of units: <b>" + units + "</b><br>");
document.write("Charges per unit: <b>" + chargesPerUnit + "</b><br><br>");
document.write("Net Amount Payable (within Due Date): <b>" + netAmount.toFixed(2) + "</b><br>");
document.write("Late payment surcharge: <b>" + lateSurcharge.toFixed(2) + "</b><br>");
document.write("Gross Amount Payable (after Due Date): <b>" + grossAmount.toFixed(2) + "</b>");