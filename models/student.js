const mongoose = require('mongoose');

// define schema/ rule to follow to create collections or tables in db

const studentSchema = new mongoose.Schema({
    name: {type:String, required:true},
    age: {type:Number, required:true},
    email:{type:String, unique:true, required:true},

}, {timestamps:true});

//create the model to represent collections or tables

const Stuent = mongoose.model('Student', studentSchema)

model.exports = Student;

