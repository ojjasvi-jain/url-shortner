const mongoose = require("mongoose");

const urlschema = mongoose.Schema({
    shorturl : {
        type : String ,
        required : true,
        unique : true
    },
    longurl : {
        type : String ,
        required : true
    },
    visitHistory : [{timestamp : { type: Number}}],
    timestamp : {   
        type: Number,
        default: Date.now
    }

})

module.exports = mongoose.model("URL", urlschema);