const mongoose = require("mongoose");

const userschema = mongoose.Schema({
    username : {
        type: String,
        required: [true,"please enter your user name"],
    },
    email : {
        type:String,
        required:[true,'please enter the email'],
        unique:[true,'email address already taken']
    },
    password:{
        type:String,
        required:[true,'please enter the password']
    },
},
{
    timestamps: true,
}
);

module.exports = mongoose.model("User",userschema);