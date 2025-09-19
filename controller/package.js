const Package = require("../model/package");
const Service = require("../model/service");
const errorHandler = require("../utils/error_handler");

const addPackage = errorHandler(async (req, res) => {
          const { serviceId, name, amount, price} = req.body;
          if(!serviceId || !name || !amount || !price){
                    return res.status(400).send({
                              message: "تأكد انك أرسلت المعلومات كاملة"
                    }) 
          }
          const package = new Package({
                    service: serviceId,
                    name,
                    amount,
                    price
          });
          await package.save();
          res.status(200).send({
                    Success: true,
                    message: "تمت اضافة البكج بنجاح",
                    package
          })        
});
const getAllPackages = errorHandler(async (req, res) => {
  const { serviceId } = req.query;

  let filter = {};
  if (serviceId) {
    filter.service = serviceId; 
  }

  const package = await Package.find(filter).populate("service");

  res.status(200).send({
    success: true,
    count: package.length,
    package,
  });
});


const deletePackage = errorHandler(async (req, res) => {
          const { packageId } = req.body;
          const package = await Package.findByIdAndDelete(packageId);
          res.status(200).send({
                    message:"تم حذف الفئة بنجاح",
                    package
          })
})
const updatePackage = errorHandler(async (req, res) => {
    const { packageId, name, amount, price } = req.body;
const package = await Package.findById(packageId);
    // const updated = await Users.findByIdAndUpdate(userId, {name}, {
    //     new: true ,
    // });

     package.name = name;
     package.amount = amount;
     package.price = price
        const updatedPackage = await package.save();
    res.status(200).json(
        updatedPackage
    )
})
const packages = errorHandler(async (req, res) => {
  const { id } = req.params;

  const service = await Service.findById(id);
  if (!service) {
    return res.status(404).send({ message: "Service not found" });
  }

  const packageList = await Package.find({ service: id }).populate('service');

  res.status(200).send({
    package: packageList
  });
});

module.exports = {
          addPackage,
          getAllPackages,
          deletePackage,
          updatePackage,
          packages
}