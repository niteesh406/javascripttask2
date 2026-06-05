//task-1:-
let marks = 75;
let result = marks ? "pass":"fail";
let grade;
if(marks>=95){
    grade = "Grade A";
}
else if(marks>=75){
    grade = "Grade B"
}
else if(marks>=60){
    garde = "Grade C";
}
else{
    grade = "No Grade";
}
console.log("Result : "+ result);
console.log("Grade : "+ grade);
//task-2:-
let salary = 25000;
let bonus = salary*0.10;
let finalSalary = salary+bonus;
console.log("Final Salary : "+finalSalary);
//task-3:-
let email = "admin@gmail.com";
let password = "12345";
if(email=== "admin@gmail.com"&& password==="12345"){
    console.log("Login Success");

}else{
    console.log("Login Failed");
}
//task-4:-
let price=2000;
let finalAmount = price >1000?price-(price*0.20):price;
console.log("Orginal price : "+price);
console.log("Final Amount : "+finalAmount);
//task-5:-
let products = ["Laptop","Mobile","Mouse","Keyboard"];
console.log("First product :",products[0]);
console.log("Last product : ",products[products.length-1]);
console.log("total pruducts:",products.length);
//task-6:-
let employee = {
    name:"Niteesh",
    department:"Development",
    salary:30000

}
console.log(employee);
console.log(employee.name);
console.log(employee.salary);
//task:7:-
let shirt = 500;
let pant = 1000;
let shoe = 1500;
let totalBill = shirt+pant+shoe;
let discountAmount = totalBill-(totalBill*0.10);
console.log("Final Amount : "+discountAmount);
//task:8:-
let age = 19;
if(age>18){
    console.log("Elgible For Voting");
}else{
    console.log("Not Elgible");
}
//task:9:-
let a = 10;
a++;
console.log("After a++ :" ,a);
++a;
console.log("After ++a : ",a);
a--;
console.log("After a-- :", a);
--a;
console.log("After --a :", a);
//task:10:-
let ispresent = true;
let iscompletedTask = true;
if(ispresent==true&& iscompletedTask==true){
    console.log("Elgible for salary");
}else{
    console.log("Not Elgible");
}
//task:11:-
let employeeone = {
    id:101,
    name:"john",
    department:"Development",
    salary:35000,
    experience:2,
    bonus:35000*0.10,
    performanceStatus:"good"

}
console.log("Employee ID :"+employeeone.id);
console.log("Employee Name :"+employeeone.name);
console.log("Department : "+employeeone.department);
console.log("Salary : "+employeeone.salary);
console.log("Experience : "+employeeone.experience);
console.log("Bonus :"+employeeone.bonus);
console.log("Final Salary : "+(employeeone.salary+employeeone.bonus));
console.log("Performance Status : "+employeeone.performanceStatus);
