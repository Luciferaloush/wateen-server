const errorHandler = require("../utils/error_handler");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require("../model/users");
const crypto = require('crypto');
const SALT = 10;
const JWT_SECRET = process.env.JWT_SECRET || 'asdxasdxajtdmwajtdmw';
const JWT_SECRETP = process.env.JWT_SECRETP || '0933@asdxALI';

const register = errorHandler(async (req, res) => {
          const {name, username, phone, password, type} = req.body;
if (!name || !username || !phone || !password) {
        return res.status(400).send({ 
            message: "invalid request"
        });
    }
 const existing = await User.findOne({ username });
    if (existing) {
        return res.status(400).send({ 
          message: 'username Already Exists',
         });
    }
    const hashedPassword = await bcrypt.hash(password, SALT);
    const user = new User({
        name,
        username,
        phone,
        password: hashedPassword,
            type: type === 'admin' ? 'admin' : 'user',
    });
    await user.save();
    const tokenSecret = user.type === 'admin' ? JWT_SECRETP : JWT_SECRET;
  const token = jwt.sign({ id: user._id }, tokenSecret);

     
    user.password = undefined;
    
    res.status(200).json({
            message: 'Registration Success', 
           token,
             ...user._doc
           });

});
const login = errorHandler(async (req, res) => {
          const { username,  password} = req.body;
if ( !username || !password) {
        return res.status(400).send({ 
            message: "invalid request"
        });
    }
    const user = await User.findOne({ username });
    if (!user) {
        return res.status(400).send({ 
          message: 'username Not Found',
         });
    }
     const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(400).send({ 
          message: 'Invalid Password'
         });
    }
    
      const tokenSecret = user.type === "admin" ? JWT_SECRETP : JWT_SECRET;
  const token = jwt.sign({ id: user._id }, tokenSecret);

    
     res.status(200).json({
        message: 'Login Success',
        token,
    _id: user._id,
    name: user.name,
    username: user.username,
    type: user.type
    });

});
const profile = errorHandler(async (req, res) => {
    const userId = req.user.id;
    const user = await User.findById(userId);
    if(!user){
        return res.status(400).json({
            message: "User Not Found"
        })
    }
    res.status(200).json({
        user
    })
});

const editProfile = errorHandler(async (req, res) => {
    const userId = req.user.id;
    const { name, username, phone } = req.body;
const user = await User.findById(userId);
    // const updated = await Users.findByIdAndUpdate(userId, {name}, {
    //     new: true ,
    // });
     user.name = name;
     user.username = username;
     user.phone = phone;
        const updatedUser = await user.save();
    res.status(200).json(
        updatedUser
    )
})

const getAdmin = errorHandler(async (req, res) => {
    const admins = await User.find({ type: "admin" })
    .select("-password -points");
    admins.password = undefined;
        admins.points = undefined;

    res.status(200).send({
        admins
    });
});
const deleteAdmin = errorHandler(async (req, res) => {
    const { id } = req.params;

    const admin = await User.findOne({ _id: id, type: "admin" });
    if (!admin) {
        return res.status(404).json({ message: "المدير غير موجود" });
    }

    await User.deleteOne({ _id: id, type: "admin" });

    res.status(200).json({
        message: "تم حذف الأدمن بنجاح",
        adminId: id,
    });
});
const getUserProfile = errorHandler(async (req, res) => {
    const {userId} = req.params;
    const user = await User.findById(userId);
    if(!user){
        return res.status(400).json({
            message: "User Not Found"
        })
    }
    user.password = undefined;
    res.status(200).json({
        user
    })
});
module.exports = {
          register,
          login,
          profile,
          editProfile,
          getAdmin,
          deleteAdmin,
          getUserProfile
}