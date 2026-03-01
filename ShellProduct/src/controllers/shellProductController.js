const ShellProductShema = require("../models/shellProduct");

// Get all product
const getShellProduct = async (req, res) => {
  try {
    const products = await ShellProductShema.find();
    if(products)
    {res.status(200).json(products);}
    else{
      res.status(200).json({message:"No data present"})
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new shell
const createShellProduct = async (req, res) => {
  try {
    const product = new ShellProductShema(req.body);
    const saveProduct = await product.save();
    res.status(201).json({saveProduct,message:"Product save"});
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getShellProduct, createShellProduct };