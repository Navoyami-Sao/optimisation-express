import { Schema, model } from "mongoose";
import { Roles, Genders } from "../enums/index.js";

const userSchema = new Schema({
    fullName: { type: String },
    phoneNumber: { type: String, unique: true, required: true },
    email: { type: String, unique: true },
    username: { type: String, unique: true },
    hashedPassword: { type: String,required:true},
    address: { type: String },
    image: { type: String },
    gender: { type: String, enum: [Genders.MALE, Genders.FEMALE] },
    role: {
        type: String, enum: [
            Roles.SUPERADMIN,
            Roles.ADMIN,
            Roles.SELLER,
            Roles.CUSTOMER,
        ]
    }
}, {
    timestamps: true,
    versionKey: false
})

export default model('User', userSchema)