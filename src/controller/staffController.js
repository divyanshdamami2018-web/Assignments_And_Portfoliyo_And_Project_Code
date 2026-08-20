const staffService = require("../service/staffService");
const httpStatus = require("../utils/httpStatus");

const registerStaff = async (req, res) => {
  const staff = await staffService.registerStaff(req.body);
  res
    .status(httpStatus.CREATED)
    .json({
      success: true,
      message: "Staff registered successfully",
      data: staff,
    });
};

const loginStaff = async (req, res) => {
  const { token, staff } = await staffService.loginStaff(req.body);
  res.cookie("token", token, { httpOnly: true });
  res
    .status(httpStatus.OK)
    .json({
      success: true,
      message: "Staff logged in successfully",
      data: staff,
    });
};

const getCurrentStaff = async (req, res) => {
  const staff = await staffService.getStaffById(req.user._id);
  res.status(httpStatus.OK).json({ success: true, data: staff });
};

const logoutStaff = (req, res) => {
  res.clearCookie("token", { httpOnly: true });
  res
    .status(httpStatus.OK)
    .json({
      success: true,
      message: "Staff logged out successfully",
      data: null,
    });
};

module.exports = {
  registerStaff,
  loginStaff,
  getCurrentStaff,
  logoutStaff,
};
