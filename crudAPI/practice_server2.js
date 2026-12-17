const express = require('express')
const app = express()

app.use(express.json())

let employees = [
    {id: 1, name: "Rahul", salary: 10000},
    {id: 2, name: "Bob", salary: 63000},
    {id: 3, name: "Jack", salary: 50000}
]

app.get('/employees', (req,res)=>{
    res.json(employees)
})


app.post('/employees', (req,res)=>{
    const newEmployee = {
        id: employees.length + 1,
        name: req.body.name,
        salary: req.body.salary
    }
    employees.push(newEmployee)
    res.status(201).json({
        message: "Employee added successfully",
        employee: newEmployee
    }) 
})

app.put('/employees/:id', (req,res)=>{
    const id = parseInt(req.params.id)
    const employee = employees.find(s => s.id === id)

    if(!employee){
        return res.status(404).json({
            message: "Employee Not Found"
        })
    }

    employee.name = req.body.name
    employee.salary = req.body.salary

    res.json({
        message: "Employee updated successfully",
        employee: employee
    })
})


app.delete('/employees/:id', (req,res)=>{
    const id = parseInt(req.params.id)

    employees = employees.filter(s => s.id !== id)

    res.json({
        message: "Employee deleted successfully",
        employees: employees
    })
})


app.listen(4000, ()=>{
    console.log('Server is running on port 4000')
})