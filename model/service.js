const mongoose = require('mongoose');
const serviceSchema = mongoose.Schema({   
          category: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Category",
                     required: true,
          },
          name: {
                    required: true,
                    type:String,
                    trim:true
          },
          icon: {
                    type: String,
                    required: true
          },
          
          
});
const Service = mongoose.model('Service',serviceSchema);
module.exports = Service;