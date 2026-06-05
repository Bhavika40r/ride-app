import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,       
        required: true
    },

    phone: { type: String, default: "" },
    photo: { type: String, default: "" },      // Cloudinary URL later
    role: { type: String, enum: ["driver", "passenger", "both"], default: "passenger" },
    bio: { type: String, default: "" }
}, { timestamps: true });

const userModel = mongoose.model("User", userSchema);

export default userModel;