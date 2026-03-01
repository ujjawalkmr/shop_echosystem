const express = require("express");
const router = express.Router();
const { getShellProduct, createShellProduct } = require("../controllers/shellProductController");


const url="items";
router.get(`/${url}/getItems`, getShellProduct);
router.post("/", createShellProduct);

module.exports = router;