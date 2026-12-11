const mongoose =require('mongoose')

let userSchema= mongoose.Schema({
            name:{
                type:String,
                minlength:[3,"Minimum 3 character is required"],
                required:[true,"Name is Required"]
            },
            age:{
                type:Number,
                required:[true,"Age is Required"],
                min:[16,"Age Must be Atleast 16"]
            },
            email:{
                type:String,
                unique:[true,"Email is Already Registered"],
                required:[true,"Email is Required"]
            },
            password:{
                type:String,
                unique:[true,"Password is Already Registered"],
                required:[true,"Password is Required"],
                minlength:[6,"Minimum 6 character is required"]
            },
            height:{
                type:Number,
               required:[true,"Height is Required"]
            },
            weight:{
                type:Number,
                required:[true,"Weight is Required"]
            },
            role:{
                type:String,
                enum:["User","Admin"]                
            }
},{timestamps:true})


let userModel=mongoose.model("users",userSchema);

module.exports=userModel;