const { CategoryModel } = require("../model/CategoryModel");

const categoryController = {
    addCategory: async (req, res) => {
        try {
            const { name } = req.body;
            if (!name) {
                return res.status(400).json({ error: true, message: "اسم التصنيف مطلوب" });
            }
            const existing = await CategoryModel.findOne({ name });
            if (existing) {
                return res.status(400).json({ error: true, message: "هذا التصنيف موجود بالفعل" });
            }
            const category = new CategoryModel({ name });
            await category.save();
            return res.status(201).json({ error: false, message: "تمت إضافة التصنيف بنجاح", category });
        } catch (err) {
            return res.status(500).json({ error: true, message: err.message });
        }
    },

    getAllCategories: async (req, res) => {
        try {
            const categories = await CategoryModel.find().sort({ name: 1 });
            return res.status(200).json({ error: false, categories });
        } catch (err) {
            return res.status(500).json({ error: true, message: err.message });
        }
    },

    updateCategory: async (req, res) => {
        try {
            const { id } = req.params;
            const { name } = req.body;
            if (!name) {
                return res.status(400).json({ error: true, message: "اسم التصنيف مطلوب" });
            }
            const updated = await CategoryModel.findByIdAndUpdate(id, { name }, { new: true });
            if (!updated) {
                return res.status(404).json({ error: true, message: "التصنيف غير موجود" });
            }
            return res.status(200).json({ error: false, message: "تم تحديث التصنيف بنجاح", category: updated });
        } catch (err) {
            return res.status(500).json({ error: true, message: err.message });
        }
    },

    deleteCategory: async (req, res) => {
        try {
            const { id } = req.params;
            const deleted = await CategoryModel.findByIdAndDelete(id);
            if (!deleted) {
                return res.status(404).json({ error: true, message: "التصنيف غير موجود" });
            }
            return res.status(200).json({ error: false, message: "تم حذف التصنيف بنجاح" });
        } catch (err) {
            return res.status(500).json({ error: true, message: err.message });
        }
    }
};

module.exports = { categoryController };