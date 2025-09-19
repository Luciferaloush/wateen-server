const Category = require("../model/category");
const errorHandler = require("../utils/error_handler");

const addCategory = errorHandler(async (req, res) => {
          const { name} = req.body;
          if(!name || !req.file){
                    return res.status(400).send({
                              message: "تأكد انك أرسلت الاسم والصورة"
                    })
          }
console.log(name);
const iconUrl = req.file.path || req.file.secure_url;
          const category = new Category({
                    name,
                    icon:iconUrl
          })
          await category.save();
          res.status(200).send({
                    category
          })
})
const getAllCategory = errorHandler(async (req, res) => {
          const category = await Category.find({});
          res.status(200).send({
                    category
          })
});

const deleteCategory = errorHandler(async (req, res) => {
          const {categoryId} = req.query;
          const category = await Category.findByIdAndDelete(categoryId);
          res.status(200).send({
                    message:"تم حذف الفئة بنجاح",
                    category
          })
})
const updateCategory = errorHandler(async (req, res) => {
    const { categoryId, name } = req.body;
const category = await Category.findById(categoryId);
    // const updated = await Users.findByIdAndUpdate(userId, {name}, {
    //     new: true ,
    // });
    const iconUrl = req.file.path || req.file.secure_url;

     category.name = name;
     category.icon = iconUrl;
        const updatedcategories = await category.save();
    res.status(200).json(
        updatedcategories
    )
})

module.exports = {
          addCategory,
          getAllCategory,
          deleteCategory,
          updateCategory
}