// const mongoose = require('mongoose');

// async function connectDB() {
//     try {
//         await mongoose.connect(process.env.MONGO_CONNECTION_STRING, {
//             useNewUrlParser: true,
//             useUnifiedTopology: true
            
//         });
       

     
//     } catch (error) {
//         console.error("Something is wrong", error);
//     }
// }

// module.exports = connectDB;
const mongoose = require('mongoose');
require('dotenv').config();

async function connectDB() {
  try {
    console.log("Connecting to:", process.env.MONGO_CONNECTION_STRING);
    await mongoose.connect(process.env.MONGO_CONNECTION_STRING, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("Yes MongoDB connected ");
  } catch (error) {
    console.error("Check your Connection Please!", error);
  }
}

module.exports = connectDB;