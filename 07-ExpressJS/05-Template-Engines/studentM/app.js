const express = require("express");
const app = express();
app.set("view engine","ejs")
app.use(express("public"));

const students = [
    {
        id: 1,
        name: "Rahul Sharma",
        course: "MERN Stack",
        age: 22,
        feesPaid: true,
        marks: 85
    },
    {
        id: 2,
        name: "Priya Verma",
        course: "UI/UX Design",
        age: 21,
        feesPaid: false,
        marks: 45
    },
    {
        id: 3,
        name: "Aman Gupta",
        course: "MERN Stack",
        age: 24,
        feesPaid: true,
        marks: 32
    }
];
students
app.get("/",(req,res)=>{
    res.render("dashboard",{
        students
    })
})
app.get("/students",(req,res)=>{
    res.render("students",{
        students
    })
})
app.get("/students/:id",(req,res)=>{
    const id = Number(req.params.id);
   const student = students.find(s=> s.id === id)
       if(!student){
        return res.status(404).send("student not found");
       }
        res.render("student-details",{student})


})


app.listen(3000,()=>{
    console.log("server is running on port 3000")
})
