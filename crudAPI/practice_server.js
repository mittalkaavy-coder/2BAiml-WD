const express = require('express');
const app = express();

// Middleware to parse JSON requests
app.use(express.json());

//Temporary student data
let students = [
    { id: 1, name: "Amit", course: "CSE", semester:"1st"},
    { id: 2, name: "Rahul", course: "AIML",  semester:"2nd"},
    { id: 3, name: "Priya", course: "IT", semester:"3rd"}
];  

//1. GET - Fetch all students
app.get('/students', (req, res) => {
    res.json(students);
});

//Start the server
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

// 2. POST - Add a new student  
app.post('/students', (req,res) =>{
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        course: req.body.course
    };
    students.push(newStudent)
    res.status(201).json({
        message: "Student added successfully",
        student : newStudent
    });
});

// 3. PUT - Update Student Details
app.put('/students/:id', (req,res) =>{
    const id = parseInt(req.params.id)
    const student = students.find(s => s.id === id)

    if(!student){
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name;
    student.course = req.body.course;

    res.json({
        message: "Student updated successfully",
        student: student
    });
});

// 4. DELETE - Delete a student 
app.delete('/students/:id', (req,res) =>{
    const id = parseInt(req.params.id)

    students = students.filter(s => s.id !== id)

    res.json({
        message: "Student deleted successfully",
        students: students
    })
})