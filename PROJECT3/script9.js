
let students = [
    {
        id: 101,
        name: "Rahul",
        age: 20,
        course: "JavaScript",
        marks: 78,

        displayDetails: function () {
            document.write("Name: " + this.name + "<br>");
            document.write("Course: " + this.course + "<br>");
            document.write("Marks: " + this.marks + "<br>");
        }
    },
    {
        id: 102,
        name: "Priya",
        age: 19,
        course: "Web Development",
        marks: 85,

        displayDetails: function () {
            document.write("Name: " + this.name + "<br>");
            document.write("Course: " + this.course + "<br>");
            document.write("Marks: " + this.marks + "<br>");
        }
    },
    {
        id: 103,
        name: "Amit",
        age: 21,
        course: "JavaScript",
        marks: 62,

        displayDetails: function () {
            document.write("Name: " + this.name + "<br>");
            document.write("Course: " + this.course + "<br>");
            document.write("Marks: " + this.marks + "<br>");
        }
    }
];


function addStudent(student) {

    let found = false;

    for (let i = 0; i < students.length; i++) {

        if (students[i].id == student.id) {
            found = true;
        }
    }

    if (found == true) {
        document.write("Duplicate Student ID!<br>");
    }
    else {
        students.push(student);
        document.write("Student Added Successfully!<br>");
    }
}


function updateStudent(id, name, course, marks) {

    let found = false;

    for (let i = 0; i < students.length; i++) {

        if (students[i].id == id) {

            students[i].name = name;
            students[i].course = course;
            students[i].marks = marks;

            found = true;
        }
    }

    if (found == true) {
        document.write("Student Updated Successfully!<br>");
    }
    else {
        document.write("Student Not Found!<br>");
    }
}


function deleteStudent(id) {

    let found = false;

    for (let i = 0; i < students.length; i++) {

        if (students[i].id == id) {

            students.splice(i, 1);
            found = true;
            break;
        }
    }

    if (found == true) {
        document.write("Student Deleted Successfully!<br>");
    }
    else {
        document.write("Student Not Found!<br>");
    }
}

function displayStudents() {

    document.write("<h3>All Students</h3>");

    for (let i = 0; i < students.length; i++) {

        document.write("ID: " + students[i].id + "<br>");
        document.write("Name: " + students[i].name + "<br>");
        document.write("Age: " + students[i].age + "<br>");
        document.write("Course: " + students[i].course + "<br>");
        document.write("Marks: " + students[i].marks + "<br>");
        document.write("<hr>");
    }
}


function displayStudentDetails(id) {

    let found = false;

    for (let i = 0; i < students.length; i++) {

        if (students[i].id == id) {

            found = true;

            document.write("<h3>Student Object Details</h3>");

            document.write("ID: " + students[i].id + "<br>");
            document.write("Name: " + students[i].name + "<br>");
            document.write("Age: " + students[i].age + "<br>");
            document.write("Course: " + students[i].course + "<br>");
            document.write("Marks: " + students[i].marks + "<br>");
        }
    }

    if (found == false) {
        document.write("Student Not Found!<br>");
    }
}

function checkResult(id) {

    let found = false;

    for (let i = 0; i < students.length; i++) {

        if (students[i].id == id) {

            found = true;

            if (students[i].marks >= 35) {
                document.write("Result: Pass<br>");
            }
            else {
                document.write("Result: Fail<br>");
            }
        }
    }

    if (found == false) {
        document.write("Student Not Found!<br>");
    }
}


function findTopper() {

    if (students.length == 0) {
        document.write("No Students Available!<br>");
        return;
    }

    let topper = students[0];

    for (let i = 1; i < students.length; i++) {

        if (students[i].marks > topper.marks) {
            topper = students[i];
        }
    }

    document.write("<h3>Topper Student</h3>");
    document.write("Name: " + topper.name + "<br>");
    document.write("Marks: " + topper.marks + "<br>");
}


function showStudentDetails(id) {

    let found = false;

    for (let i = 0; i < students.length; i++) {

        if (students[i].id == id) {

            students[i].displayDetails();
            found = true;
        }
    }

    if (found == false) {
        document.write("Student Not Found!<br>");
    }
}


document.write("<h2>Student Management System</h2>");

addStudent({
    id: 104,
    name: "Jay",
    age: 20,
    course: "HTML",
    marks: 90,

    displayDetails: function () {
        document.write("Name: " + this.name + "<br>");
        document.write("Course: " + this.course + "<br>");
        document.write("Marks: " + this.marks + "<br>");
    }
});

document.write("<hr>");

updateStudent(101, "Rahul Patel", "JavaScript", 88);

document.write("<hr>");

deleteStudent(103);

document.write("<hr>");

displayStudents();

document.write("<hr>");

displayStudentDetails(102);

document.write("<hr>");

checkResult(102);

document.write("<hr>");

findTopper();

document.write("<hr>");

showStudentDetails(101);
