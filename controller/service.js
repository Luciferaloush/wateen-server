const Service = require("../model/service");
const errorHandler = require("../utils/error_handler");
const Category = require("../model/category");
const add = errorHandler(async (req, res) => {
          const {categoryId, name} = req.body;
          if(!categoryId || !name || !req.file){
                return res.status(400).send({
                              message: "تأكد انك أرسلت المعلومات كاملة"
                    })    
          }
          const iconUrl = req.file.path || req.file.secure_url;

          const service = new Service({
                    category: categoryId,
                    name,
                    icon: iconUrl
          });
          await service.save();

          res.status(200).send({
                    success: true,
                    message: "تمت إضافة الخدمة بنجاح",
                    service
          })
});
const allService = errorHandler(async (req, res) => {
  const { categoryId } = req.query; 

  let filter = {};
  if (categoryId) {
    filter.category = categoryId;
  }

  const service= await Service.find(filter).populate("category", "name");

  res.status(200).send({
    success: true,
    count: service.length,
    service,
  });
});





const updateServices = errorHandler(async (req, res) => {
    const { serviceId, name } = req.body;
const service = await Service.findById(serviceId);
   
              const iconUrl = req.file.path || req.file.secure_url;
     service.name = name;
          service.icon = iconUrl;

        const updatedService = await service.save();
    res.status(200).json(
        updatedService
    )
})

const deleteService = errorHandler(async (req, res) => {
  const { id } = req.params;
  const service = await Service.findByIdAndDelete(id);

  if (!service) {
    return res.status(404).json({ SUCCESS: false, message: "Service not found" });
  }

  res.status(200).json({ SUCCESS: true, message: "Service deleted successfully" });
});


const services = errorHandler(async (req, res) => {
  const  { id }  = req.params;

  const category = await Category.findById(id);
  if (!category) {
    return res.status(404).send({ message: "Category not found" });
  }
  const service = await Service.find({category: id});
  res.status(200).send({
    service
  })
})
module.exports = {
          add,
          allService,
          updateServices,
          deleteService,
          services
}