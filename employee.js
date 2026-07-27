
const employee = [
    {
        id: 123,
        name: "ali",
        age: 19,
        dep: "CS",
        salary: 18000
    },
    {
        id: 456,
        name: "ahmed",
        age: 21,
        dep: "hr",
        salary: 22000
    },
    {
        id: 789,
        name: "sohaib",
        age: 23,
        dep: "CS",
        salary: 25000
    }
]
const names = employee.find((emp) => emp.name === "sohaib" )
console.log(names)
const depart = employee.filter((emp) => emp.dep === "CS")
console.log(depart)

const sal = employee.reduce((top, employee) => {
    return top + employee.salary
}, 0)
const avg = sal/employee.length
console.log("salary:", sal)
console.log("Average:", avg)

const update = employee.map((emp) => {
    return {
        ...employee,
        loaction: "lahore"
    }
})
console.log(update)