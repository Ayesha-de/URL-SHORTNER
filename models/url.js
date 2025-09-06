const mongoose = require("mongoose");

const user_schema = new mongoose.Schema(
  {
    shorturl: {
      type: String,
      unique: true,
      require: true,
    },
    redirecturl: {
      //origianl url
      type: String,
      require: true,
    },
    visitHistory: [{  timestamps: {
      type: Date,
      default: Date.now,
    } }],
  },
  {
     timestamps: true,
  }
);
 
const url = mongoose.model("url" , user_schema)
module.exports = url ;