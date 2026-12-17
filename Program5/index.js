const express = require('express')
const fs = require('fs')

const app = express()

//HOME Route
app.get('/', (req,res)=>{
    fs.readFile('./pages/home.html', 'utf8', (err,data)=>{
        res.send(data)
    })
})

//ABOUT Route
app.get('/about', (req,res)=>{
    fs.readFile('./pages/about.html', 'utf8', (err,data)=>{
        res.send(data)
    })
})

//CONTACT Route
app.get('/contact', (req,res)=>{
    fs.readFile('./pages/contact.html', 'utf8', (err,data)=>{
        res.send(data)
    })
})

// Start Server
app.listen(3000, () => {
    console.log('Server running on port 3000')
})
