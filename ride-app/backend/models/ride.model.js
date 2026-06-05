import mongoose from "mongoose";

const rideSchema= new mongoose.Schema ({

    from:{
        type : String,
        required : true,
    },
    to:{
        type : String,
        required : true,
    },
    date:{
        type : Date,
        required : true,
    },
    time:{
        type : String,
        required : true,
    },
    seats:{
        type : Number,
        required : true,
    },
    price:{
        type : Number,
        required : true,
    },
 
    driverId:{
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true,
    },
    status: {
        type: String,
        enum: ["upcoming", "in-progress", "completed", "cancelled"],
        default: "upcoming",
    },

}, {timestamps: true});


const rideModel = mongoose.model("Ride",rideSchema);

export default rideModel;