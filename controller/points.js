const Users = require("../model/users");
const errorHandler = require("../utils/error_handler");

const add = errorHandler(async (req, res) => {
          const { userId } = req.params;

          const user = await Users.findByIdAndUpdate(
                    userId,
                    {$inc: { points: 1}},
                    { new: true }
          );
          if(!user){
                    return res.status(404).send({
                              message: "المستخدم غير موجود"
                    })
          }
          res.status(200).send({
                    message: "تمت اضافة النقاط بنجاح",
                    points: user.points
          })
});

const restPoints = errorHandler(async (req, res) => {
          const { userId } = req.params;
          const user = await Users.findByIdAndUpdate(
                    userId,
                    { $set: { points: 0}},
                    { new: true}
          );
          if(!user){
                    return res.status(404).send({
                              message: "المستخدم غير موجود"
                    })
          }
          res.status(200).send({
                    message: "تمت اعادة تعيين النقاط بنجاح",
                    points: user.points
          })
});

module.exports = {
          add,
          restPoints
}