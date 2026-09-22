require('dotenv').config();
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
const { BookModel } = require("./model/BookModel");

const fixCovers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ DB Connected");

    const coverDir = path.join(__dirname, "covers");
    const files = fs.readdirSync(coverDir).filter(f => 
      /\.(jpg|jpeg|png|webp)$/i.test(f)
    );

    if (files.length === 0) {
      console.log("❌ لا توجد صور في مجلد covers");
      process.exit(1);
    }
    console.log(`📁 وجدت ${files.length} صورة`);

    // يجيب كل الكتب (مو بس الناقصة) عشان يستبدل الصور القديمة
    const allBooks = await BookModel.find({});
    console.log(`📚 وجدت ${allBooks.length} كتاب`);

    for (let i = 0; i < allBooks.length; i++) {
      const book = allBooks[i];
      const imageFile = files[i % files.length];
      const imagePath = path.join(coverDir, imageFile);

      const imageBuffer = fs.readFileSync(imagePath);
      const ext = path.extname(imageFile).slice(1).toLowerCase();
      const mimeType = ext === "jpg" ? "jpeg" : ext;
      const base64Image = `data:image/${mimeType};base64,${imageBuffer.toString("base64")}`;

      await BookModel.findByIdAndUpdate(book._id, { coverImage: base64Image });
      console.log(`✅ ${book.title} → ${imageFile} (${(imageBuffer.length / 1024).toFixed(1)} KB)`);
    }

    console.log("\n🎉 تم تحديث كل الأغلفة بالصور الجديدة!");
    process.exit(0);
  } catch (err) {
    console.error("❌ خطأ:", err.message);
    process.exit(1);
  }
};

fixCovers();