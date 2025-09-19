const mongoose = require('mongoose');
const userSchema = mongoose.Schema({          
          name: {
                    required: true,
                    type:String,
                    trim:true

          },
           username: {
                    required: true,
                    type:String,
                    trim:true

          },
          phone:{
                    required : true,
                    type : String,
          },
          password : {
                    required : true,
                    type : String,
                    validate:{
                              validator:(value)=>{

                                        return value.length > 6;
   
                              },
                              message : 'Please enter al long password'
                    }
          },

          type : {
                    type: String,
                    enum: ['admin', 'user'],
                    default: 'user'
          },
          points:{
            type: Number,
            default: 0
          }
          
});
const Users = mongoose.model('User',userSchema);
module.exports = Users;