const { model, Schema } = require('../connection');

const mySchema = new Schema({
    name: String,
    email: { type: String, required: true, unique: true },
    company: String,
    password: { type: String }, // Made password optional
    googleId: { type: String },   // To store the user's Google ID
    createdAt: { type: Date, default: Date.now },
});
module.exports = model('User', mySchema);
