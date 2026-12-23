
function largest() {
    var a = Number(prompt("Enter first number"));
    var b = Number(prompt("Enter second number"));

    if (a > b) {alert(a + " is largest");
    } else if (b > a) {
        alert(b + " is largest");} else {
        alert("Both numbers are equal");
    }
}
//largest();


function grading() {
    var marks = Number(prompt("Enter your marks"));

    if (marks < 0 || marks > 100) {
        alert("Invalid marks");}
         else if (marks >= 90) {
        alert("Grade A");} else if (marks >= 75) {
        alert("Grade B");
    } else if (marks >= 60) {
        alert("Grade C");} else if (marks >= 33) {
        alert("Grade D");
    } else {    alert("Fail");
    }
}
//grading();
function checkNumber() {
    var num = Number(prompt("Enter a number"));

    if (num > 0) {alert("Positive Number");
   
    } 
    else if (num < 0) {alert("Negative Number");
    } else {
        alert("Zero");
    }
}
//checkNumber();
function odd (){
var a= prompt("enter number")
if (a %2 == 0){alert("even")}  
else {alert("odd")}


}
//odd()
function anshul (){
    
     for(var i=10 ; i<=100 ; i++){
         console.log(i);
   }

 }
//anshul()
 