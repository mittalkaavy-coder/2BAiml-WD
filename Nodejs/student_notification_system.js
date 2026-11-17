const EventEmitter = require('events')

const student = new EventEmitter()

student.on('studentRegistered', (name,rollNo) => {
    console.log("Name:",name)
    console.log("Roll Number:", rollNo)
})

student.on('studentLogout', () =>{
    console.log("Student has logged out successfully.")
})

student.emit('studentRegistered', 'Kaavy Mittal', 88)
student.emit('studentLogout')