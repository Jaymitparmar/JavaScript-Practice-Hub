let student = {
    GRID: 12244,
    fName: "Jaymit",
    lName: "Parmar",
    email: "jaymit@gmail.com",
    phone: 7845220130,
    course: "Master In Full Stack Development",
    isPlaced: false,
    isNSDC: true,
    subCourse: ["C", "C++", "HTML-CSS-MQ-BT", "Javascript-Typescript", "ReactJS", "NodeJS", "PHP", "DSA", "Projects"],
    joinDate: new Date(Date.now()),
    image: "https://rnw-public-pro.s3.amazonaws.com/AdmissionDocumentsAssets/a4c693b6-9ae0-4ca0-b506-4056be62b164.jpg"
}

student.email ="abc12@gmail.com";
student.city ="Surat";

console.log(student.hobby);


delete student.phone;



console.log(student);
document.write(`<div>
    <img src="${student['image']}"/>
    <h4> ${student.fName.toUpperCase()} ${student.lName.toUpperCase()}</h4>
    <p><b>GRID :</b> ${student.GRID}</p>
    <p><b>Email :</b> ${student.email}</p>
    <p><b>Contact :</b> ${student.phone}</p>
    <p><b>Course :</b> ${student.course}</p>
    <div>
        <h5> Sub Course : </h5>
        <ul>
            ${student.subCourse.map((course) => {
                return `<li>${course}</li>`
            }).join('')}
        </ul>
    </div>
    <p><b>Places :</b> ${student.isPlaced ? "Success" : "Pending"}</p>
    <p><b>NSDC :</b> ${student.isNSDC ? "Completed" : "Pending"}</p>
    <p><b>Joining Date :</b> ${student.joinDate}</p>
</div>`);

let objKeysArray = Object.keys(student);
let objValuesArray = Object.values(student);

console.log(objKeysArray); 
console.log(objKeysArray.length); 

console.log(objValuesArray);

console.log(Object.entries(student)); 
let array = [["apple", 150], ["Banana", 60], ["Kiwi", 350]];
console.log(Object.fromEntries(array));