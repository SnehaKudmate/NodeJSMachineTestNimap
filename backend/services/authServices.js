const responseHandler = require("../middleware/responseMiddleware");
const db = require("../config/db");
const createLogger  = require('../utils/logger');
const logger = createLogger("Auth_Service");
const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcrypt");
const jwtConfig = require("../config/jwtConfig");
const jwt = require("jsonwebtoken");

const authServices = {
  register: async (req) => {
    try {
      const { fname, lname, email, password, mobile } = req;
      logger.info(fname, lname, email, password, mobile);

      const existingUser = await db("members").where({email}).first();
      
      if(existingUser){
        return responseHandler.failed("User_already_exist", existingUser);
      } 

      const userId = uuidv4();
      const hashedPassword = await bcrypt.hash(password, 10);

      await db("members").insert({
        id: userId,
        fname,
        lname,
        email,
        password: hashedPassword,
        mobile,
      });

      const newUser = await db("members").where("email", email).first();
      logger.info("created : ", newUser);
      return responseHandler.success("Registration_Success", newUser);
    } catch (error) {
      logger.info("Registration_Error", error);
      return responseHandler.failed("Registration_Error", error);
    }
  },
  login: async (req) => {
    try {
      const { email, password } = req;
      const user = await db("members").where({ email }).first();

      if (!user) {
        logger.error(`No user found with email: ${email}`);
        return responseHandler.failed("User_Not_Found", user);
      }
      const isPasswordValid = await bcrypt.compare(password, user.password);

      if (!isPasswordValid) {
        logger.error(`Invalid password for user: ${email}`);
        return responseHandler.failed("User_Not_Found", isPasswordValid);
      }

      const tokenPayload = {
        id: user.id,
        fname: user.fname,
        lname: user.lname,
        email: user.email,
      };

      const loginToken = jwt.sign(tokenPayload, jwtConfig.secret, {
        expiresIn: jwtConfig.expiresIn,
      });

      logger.info(`Login successful for user: ${email}`);
      return responseHandler.success("Login_Success", {
        user,
        token: loginToken,
      });
    } catch (error) {
      logger.error(`Login service failed : ${error.message}`, {
        stack: error.stack,
      });
      return responseHandler.failed("Login_Failed", error.message);
    }
  },
};

module.exports = { authServices };
