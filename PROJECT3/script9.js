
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

    for (let s of students) {

        if (s.id == student.id) {
            document.write("Duplicate Student ID!<br>");
            return;
        }
    }

    students.push(student);
    document.write("Student Added Successfully!<br>");
}


function updateStudent(id, name, course, marks) {

    for (let s of students) {

        if (s.id == id) {

            s.name = name;
            s.course = course;
            s.marks = marks;

            document.write("Student Updated Successfully!<br>");
            return;
        }
    }

    document.write("Student Not Found!<br>");
}


function deleteStudent(id) {

    for (let i = 0; i < students.length; i++) {

        if (students[i].id == id) {

            students.splice(i, 1);
            document.write("Student Deleted Successfully!<br>");
            return;
        }
    }

    document.write("Student Not Found!<br>");
}


function displayStudents() {

    document.write("<h3>All Students</h3>");

    for (let s of students) {

        document.write("ID: " + s.id + "<br>");
        document.write("Name: " + s.name + "<br>");
        document.write("Age: " + s.age + "<br>");
        document.write("Course: " + s.course + "<br>");
        document.write("Marks: " + s.marks + "<br>");
        document.write("<hr>");
    }
}


function displayStudentDetails(id) {

    for (let s of students) {

        if (s.id == id) {

            document.write("<h3>Student Object Details</h3>");

            document.write("ID: " + s.id + "<br>");
            document.write("Name: " + s.name + "<br>");
            document.write("Age: " + s.age + "<br>");
            document.write("Course: " + s.course + "<br>");
            document.write("Marks: " + s.marks + "<br>");

            return;
        }
    }

    document.write("Student Not Found!<br>");
}


function checkResult(id) {

    for (let s of students) {

        if (s.id == id) {

            if (s.marks >= 35) {
                document.write("Result: Pass<br>");
            }
            else {
                document.write("Result: Fail<br>");
            }

            return;
        }
    }

    document.write("Student Not Found!<br>");
}


function findTopper() {

    if (students.length == 0) {
        document.write("No Students Available!<br>");
        return;
    }

    let topper = students[0];

    for (let s of students) {

        if (s.marks > topper.marks) {
            topper = s;
        }
    }

    document.write("<h3>Topper Student</h3>");
    document.write("Name: " + topper.name + "<br>");
    document.write("Marks: " + topper.marks + "<br>");
}


function showStudentDetails(id) {

    for (let s of students) {

        if (s.id == id) {

            s.displayDetails();
            return;
        }
    }

    document.write("Student Not Found!<br>");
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
