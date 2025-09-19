const mongoose = require('mongoose');
const packageSchema = mongoose.Schema({   
          service: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Service",
                     required: true,
          },
          name: {
                    required: true,
                    type:String,
                    trim:true
          },
          amount: {
                     type: String,
                    required: true
          },
          price: {
                    type: Number,
                    required: true
 
          }
         
          
          
});
const Package = mongoose.model('Package',packageSchema);
module.exports = Package;