let obj = {
    name : "Deba",
    age : 25,
    profession : "Developer",
}

let student = {
    name : "Ngozi Adeyemi",
    age : 21,
    department : "Computer science",
    isEnrolled : true
}
console.log(student.name)
console.log(student["age"])

let employee = {
    name : "Deba Omoregbee",
    role : "Frontend Developer",
    salary : 450000,
    city : "Lagos"
}

let newName = employee.name
let newRole = employee.role

const {name, salary } = employee
console.log(name)
console.log(salary)

let courses = {
    CSC401 : "Data Structures",
    CSC402 : "Algorithms",
    CSC403 : "Operating Systems",
    CSC404 : "Database Systems"
}

let {CSC401 : CSC400} = courses
console.log(CSC400)

let person = {
    name : "Deba",
    opay : true 
}
console.log(person)
let {opay : palmpay, name : myname} = person
console.log(palmpay)
console.log(myname)

// spread operator
let profile = {name: "Ada", age: 22};

let updatedProfile = {
    ...profile,
    city: "Abuja"
}
console.log(updatedProfile);


const user = {
    name : "Deba",
    password : "12345",
    isFemale : true,
    city : "Abuja",
    age : 23
}
console.log(Object.keys(user))
console.log(Object.values(user))
console.log(Object.entries(user))



// for in
 for (let key in user){
     console.log("theses are the keys :" + user)
     console.log("these are the values :" + user[key])
}