import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
  banner: {
    type: [String],
    default: [],
  },
  categories: {
    type: [String],
    default: [],
  },
}, { timestamps: true });

const Admin = mongoose.model("Admin", adminSchema);
export default Admin;
