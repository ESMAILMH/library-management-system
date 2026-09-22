const { Schema } = require("mongoose");

const CategorySchema = new Schema({
    name: { type: String, required: true, unique: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = { CategorySchema };