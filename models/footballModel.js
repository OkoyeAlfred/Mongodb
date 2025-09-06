const mongoose = require('mongoose');

const footballSchema = new mongoose.Schema({
    playername:{
        type:String,
        unique:true,
        required:true
    },

    jerseynumber:{
        type:Number,
        unique:true,
        required:true,
        min:1,
        max:99
    },

    position:{
        type:String,
       enum: ['Goal Keeper', 'Right Back','Left Back','Center Back','defensive Midfielder','Attacking Midfielder','Right Wing','Left Wing','Striker'],
       required:true
    },

    wing:{
        type:String,
        enum:['left','right','center'],
        default:'center'
    },

    isReserve:{
        type: Boolean,
        default:false
    }
},{timestamps:true});
const footballmodel = mongoose.model('fly', footballSchema)

module.exports = footballmodel