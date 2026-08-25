const asyncHandler = require("express-async-handler");
const { apiResponse } = require("../../utils/apiResponse");
const { AuthService } = require("./auth.service");
const {
  refreshCookieOptions,
  accessCookieOptions,
  signAccess_token,
  signRefresh_token,
} = require("../../utils/cookieOptions");
const RefreshModel = require("../../models/refresh.model");
const UserModel = require("../../models/user.model")
()

const genrateToken = (res,user) => {
  const accessToken = signAccess_token(user);
  const refreshToken = signRefresh_token(user);

  res.cookie("refreshToken", refreshToken, refreshCookieOptions);
  res.cookie("accessToken",access.Token, accessCookieOptions);
  return{
    accessToken:accessToken ,
    refreshToken:refreshToken
  }
};

//register
const registerController = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const userData = await AuthService.registerService({ name, email, password ,role});

 const tokens =  generateToken(res,userData.user);

const refreshTokendata = await AuthService.createRefreshService(userId:userData.user.__id,token:tokens.refreshToken);
  res.status(201).json(apiResponse(201, {data:userData,refreshToken:refreshTokendata,accessToken:tokens.accessToken}, "User created successfully"));
});

//login user
const loginController = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await AuthService.loginService({ email, password });

  const tokens =  generateToken(res,userData.user);

  res.status(200).json(apiResponse(200, result, "User logged in successfully"));
});

//refresh token
const refreshTokenController = async (req, res) => {
  const { refreshToken } = req.body;
};
// logout user
const logoutController = async (req, res) => {
  const { refreshToken } = req.body;
};

//reset password
const resetPassword = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;
};
