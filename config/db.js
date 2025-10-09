const mongoose = require('mongoose');

const connectDB = async ()=>{

    try {
        await mongoose.connect(process.env.MONGO-URI, {
            useNewUriParser: true,
            UseUnifiedTopology: true,

        });

        console.log("MongoDB connected");
        
    } catch (error) {
        console.error(error.message);
        process.exit(1)
    }
};

module.exports = connectDB;