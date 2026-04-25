const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema(
    {
        user:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        title:{
            type: String,
            required: [true, "Title is required"],
            trim: true,
        },
        description:{
            type: String,
            default: "",
            trim: true,
        },
        isRead:{
            type: Boolean,
            default: false,
        },
        isCompleted:{
            type: Boolean,
            default: false,
        },
        priority:{
            type: String,
            enum: ["low","medium","high"],
            default:"medium",
        },
        dueDate:{
            type: Date,
            default:null,
        },
    },
    {timestamps:true}
);

module.exports = mongoose.model("Todo", todoSchema);