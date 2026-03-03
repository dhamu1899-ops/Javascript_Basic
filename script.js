
// Task 1 – Variables + Output


let name1 = "Dhamodharan";
let age = 25;
let city = "Coimbatore";

console.log("My name is " + name1 + ".");
console.log("I am " + age + " years old.");
console.log("I am from " + city + ".");



// Task 2 – Alert + Confirm + Prompt


let userName = prompt("Enter your name:");
alert("Welcome " + userName + "!");

let choice = confirm("Do you want to learn JavaScript?");

if (choice === true) {
    alert("Great Choice!");
} else {
    alert("No Problem!");
}



// Task 3 – Data Type Checker


let str = "Hello";
let num = 100;
let bool = true;
let undef;
let empty = null;

console.log("Value: " + str + " | Type: " + typeof str);
console.log("Value: " + num + " | Type: " + typeof num);
console.log("Value: " + bool + " | Type: " + typeof bool);
console.log("Value: " + undef + " | Type: " + typeof undef);
console.log("Value: " + empty + " | Type: " + typeof empty);



// Task 4 – Colors Object


let colors = {
    first: "Red",
    second: "Blue",
    third: "Green",
    fourth: "Yellow",
    fifth: "Pink",
    sixth: "Black",
    total: 6
};

console.log("First Color: " + colors.first);
console.log("Last Color: " + colors.sixth);
console.log("Total Colors: " + colors.total);

console.log(colors.first);
console.log(colors.second);
console.log(colors.third);
console.log(colors.fourth);
console.log(colors.fifth);
console.log(colors.sixth);




// Task 5 – Subject Object (Dynamic Access)


let subjects = {
    0: "Math",
    1: "Science",
    2: "English",
    3: "History",
    4: "Computer"
};

let index = prompt("Enter index (0 to 4):");

console.log("Selected Subject: " + subjects[index]);




// Task 6 – Student Object


let student = {
    name: "Dhamodharan",
    age: 25,
    course: "JavaScript",
    skill1: "HTML",
    skill2: "CSS",
    skill3: "JavaScript"
};

console.log("Student Name: " + student.name);
console.log("Second Skill: " + student.skill2);
console.log("Course Name: " + student.course);




// Task 7 – Product Object


let product = {
    name: "Laptop",
    price: 45000,
    category: "Electronics",
    inStock: true
};

console.log("Product Name: " + product.name);
console.log("Price: " + product.price);
console.log("Available: " + (product.inStock ? "Yes" : "No"));

if (product.inStock === false) {
    console.log("Out of Stock");
}



// Task 8 – Fruit Object


let fruits = {
    tropical1: "mango",
    tropical2: "pineapple",
    berry1: "strawberry",
    berry2: "blueberry",
    citrus1: "orange",
    citrus2: "lemon",
    totalCategories: 3
};

console.log("Blueberry: " + fruits.berry2);
console.log("Mango: " + fruits.tropical1);
console.log("Lemon: " + fruits.citrus2);
console.log("Total Categories: " + fruits.totalCategories);