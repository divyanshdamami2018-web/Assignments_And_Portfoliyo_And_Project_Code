const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const StaffModel = require("../model/staffModel");
const apiError = require("../utils/apiError");

const toSafeStaff = (staff) => ({
  id: staff._id,
  name: staff.name,
  email: staff.email,
  department: staff.department,
});

const registerStaff = async (data) => {
  const existingStaff = await StaffModel.findOne({ email: data.email });

  if (existingStaff) {
    throw apiError.conflict(`Email '${data.email}' already exists`);
  }

  const staff = await StaffModel.create(data);
  return toSafeStaff(staff);
};

const loginStaff = async ({ email, password }) => {
  const staff = await StaffModel.findOne({ email });

  if (!staff || !(await bcrypt.compare(password, staff.password))) {
    throw apiError.unauthorized("Invalid email or password");
  }

  const token = jwt.sign(
    {
      id: staff._id,
      department: staff.department,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" },
  );

  return { token, staff: toSafeStaff(staff) };
};

const getStaffById = async (id) => {
  const staff = await StaffModel.findById(id);

  if (!staff) {
    throw apiError.unauthorized("Invalid authentication");
  }

  return toSafeStaff(staff);
};

module.exports = {
  registerStaff,
  loginStaff,
  getStaffById,
};
