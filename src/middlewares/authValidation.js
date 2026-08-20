
const jwt = require("jsonwebtoken");

let secretKey = process.env.secret_key;

const AuthModel = require("../model/authModel");

const authMiddleware = async (req, res, next) => {
 
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).send("Access denied. No token provided.");
  }
  const decoded = jwt.verify(token, secretKey);
  if (!decoded) {
    return res.status(400).send("please login again.");
  }

  console.log("decoded", decoded);

 
  const userData = await AuthModel.findById(decoded.id);

  
  req.user = userData;


  next();
};

module.exports = authMiddleware;
