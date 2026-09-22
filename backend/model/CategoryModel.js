const { model } = require("mongoose");
const { CategorySchema } = require("../schemas/CategorySchema");

const CategoryModel = new model("Category", CategorySchema);

module.exports = { CategoryModel };