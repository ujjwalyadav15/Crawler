const mongoose = require('mongoose');
const url = 'mongodb+srv://ujjwalyaduvanshi2:ujjwal123@cluster0.k1lw9ua.mongodb.net/crawler?retryWrites=true&w=majority&appName=Cluster0'


// asynnchornous function 
mongoose.connect(url)
    .then((result) => {
        console.log('database Connected ');
    })
    .catch((err) => {
        console.log(err);
    });

// console.log('another statement')
module.exports = mongoose;