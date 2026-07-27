const employee = {
    id: 123,
    name: "sohaib",
    salary: 3000
}

//Create
employee.dep = "IT"

//Update
employee.id = 789

//delete
delete employee.dep

// with dot(.) notation
console.log(employee.name)

// with bracket notation

console.log(employee["name"])

// for..in 
for (let key in employee) {
 console.log(key)  // key
console.log(key, employee[key])
}

// object..keys

console.log(Object.keys(employee)) //keys

Object.keys(employee).forEach(keys => {  
    console.log(keys, employee[keys])
})

// ******************************Map, reduce, filter***********************
const student = [
    {
        name : "sohaib",
        age : 22
    },
    {
        name : "ali",
        age : 12
    },
    {
        name : "hassan",
        age : 20
    }
]


// Map

const name = student.map(student => {
    return student.age
}
)
console.log(name)

//filter

const name = student.filter(student => {
    return student.age >= 20
})
console.log(name)

//reduce

const totalAge = student.reduce((acc, student) => {
    return acc + student.age
}, 0)
console.log(totalAge)



// find and findindex
const age = [20, 12, 19, 25 ]
const b = age.find((adult) => {
    return adult>=18
})
console.log(b)

// some and every

const age = [100,19,18,20]
const b = age.every((age) => {
    return age>=18
})
console.log(b)

// sort

const fruits = ["banana", "orange", "apple", "mango"]
fruits.sort()
console.log(fruits)


const age = [11, 2, 45, 15, 30]
age.sort((a, b) => b - a )
console.log(age)
