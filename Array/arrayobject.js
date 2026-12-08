let allStudents = [
    {
        GRID: 13201,
        fName: "Jaymit",
        lName: "Parmar",
        gender: "Male",
        isPlaced: false,
        course: "Master In Full Stack Development",
        subCourse: ["C", "C++", "HTML-CSS-MQ-BT", "Javascript-Typescript", "ReactJS", "NodeJS", "DSA", "Projects"],
        joinDate: "18/02/2026",
        image: "https://rnw-public-pro.s3.amazonaws.com/AdmissionDocumentsAssets/a4c693b6-9ae0-4ca0-b506-4056be62b164.jpg"
    },

    {
        GRID: 15632,
        fName: "Sneh",
        lName: "Patel",
        gender: "Male",
        isPlaced: false,
        course: "Master In Software Development",
        subCourse: ["C", "C++", "HTML-CSS-MQ-BT", "Javascript-Typescript", "ReactJS", "NodeJS", "PHP", "DSA", "Projects"],
        joinDate: "10/03/2026",
        image: "https://rnw-public-pro.s3.amazonaws.com/AdmissionDocumentsAssets/b5fb09e2-661b-457a-bf7b-bc0b8352c10e.jpeg"
    },
];


allStudents.push({
    GRID: 25314,
    fName: "Kavya",
    lName: "Kumari",
    gender: "Female",
    isPlaced: true,
    course: "Master In Graphics Design",
    subCourse: ["Photoshop", "In-Design", "Coreldraw", "Design Fundamental"],
    joinDate: "25/03/2025",
    image: "kavyakumari.png"
})



let object = {
    fname: "Kavyant",
    lname: "Patel",
    age: 22,
    methods: function (a, b) {
        console.log("Hello Function is called...", a + b);
        return this.fname + " " + this.lname;
    },
    fullName: this.fname + " " + this.lname,
}

let fullName = object.methods(10, 20);

console.log(fullName);
console.log(object.fullName);