var sub1 = +prompt("Enter your marks:");
var sub2 = +prompt("Enter your marks:");
var sub3 = +prompt("Enter your marks:");
var obtainedMarks = sub1 + sub2 + sub3;
var totalMarks = 300;
var percentage = (obtainedMarks / totalMarks) * 100;
var grade, remarks;
if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
}
 else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
}
    else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
}
    else if (percentage < 50) {
    grade = "Fail";
    remarks = "Sorry";
}
if (percentage > 100 || percentage < 0) 
    {
    grade = "invalid grade";
    remarks = "invalid marks";
    marksobtaine = "invalid marks";
    percentage = "invalid percentage";
    document.write("Invalid marks you entered.");
}
if (obtainedMarks > totalMarks ) {
    obtainedMarks = "invalid marks";
}
document.write("<h1>Mark Sheet</h1> <hr>");
document.write("<table border='1' align='center' cellpadding='10' cellspacing='15' width='50%' bgcolor='gray'>");
document.write("<tr><th>Total Marks:</th><td>" + totalMarks + "</td></tr>");
document.write("<tr><th>Marks Obtained:</th><td>" + obtainedMarks + "</td></tr>");
document.write("<tr><th>Percentage:</th><td>" + percentage + "%</td></tr>");
document.write("<tr><th>Grade:</th><td>" + grade + "</td></tr>");
document.write("<tr><th>Remarks:</th><td>" + remarks + "</td></tr>");