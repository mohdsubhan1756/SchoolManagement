import mongoose from "mongoose";

const connectDB = () => {
    mongoose.connect(process.env.MONGODB_URI)
        .then(() => console.log("Connected to database"))
        .catch((error) => console.log(`Error connecting db ${error}`))
}

export default connectDB