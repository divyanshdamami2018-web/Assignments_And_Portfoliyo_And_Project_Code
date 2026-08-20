

const authService = require("../service/authService");

/**
 * @desc   Naya user register karo
 * @route  POST /auth/register
 */
const registerUser = async (req, res) => {
  try {
 
    const { name, email, password, role } = req.body;

    await authService.registerService({ name, email, password, role });
    res.send("user created successfully");
  } catch (err) {
  
    res.status(500).send("internal server error");
    console.log(err);
  }
};

/**
 * @desc   Login karo, cookie me token set karo
 * @route  POST /auth/login
 */
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Service token banake wapas karti hai
    const token = await authService.loginService({ email, password });

    res.cookie("token", token, { httpOnly: true });
    res.send("login successful");
  } catch (err) {
  
    res.status(500).send("internal server error");
    console.log(err);
  }
};

/**
 * @desc   Logout — cookie hata do
 * @route  POST /auth/logout
 */
const logoutUser = (req, res) => {
  try {
   
    res.clearCookie("token", { httpOnly: true });
    res.send("logout successfully");

  } catch (err) {
    console.log(err);
  }
};

module.exports = { registerUser, loginUser, logoutUser };
