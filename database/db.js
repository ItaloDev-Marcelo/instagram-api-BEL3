const mongoose = require('mongoose');

const ConnectDB = async () => {
    try {
       await mongoose.connect(process.env.MONGO_URI)
       console.log('connected to MONGODB successfully!')
    }catch(e) {
        console.log('Erro to connect on MONGODB, please try again!')
        console.log(e);
        process.exit(1)
    }
}   

module.exports = ConnectDB;