let Validator = require("validatorjs");
const createLogger = require("../utils/logger");
const { registrationRules, loginRules } = require("../validationRules/rules");
const { authServices } = require("../services/authServices");
const logger = createLogger("Auth_Controller");

const authController = {
  register: async (req, res, next) => {
    try {
      let validation = new Validator(req.body, registrationRules);

      if (validation.fails()) {
        return res.status(400).json({ errors: validation.errors.errors });
      }

      const serviceResult = await authServices.register(req.body);
      res.json(serviceResult);
    } catch (error) {
      logger.error(`Error during user registration: ${error.message}`);
      next(error);
    }
  },

  login: async (req, res, next) => {
    try {
      const { email } = req.body;
      let validation = new Validator(req.body, loginRules);
      if (validation.fails()) {
        res.status(400).json({ errors: validation.errors.errors });
      }
      const loginCheck = await authServices.login(req.body);

      if (!loginCheck.status) {
        console.log(loginCheck);
        logger.error(`Login failed for user: ${email}`);
        return res.json(loginCheck);
      }

      logger.info(`User logged in: ${email}`);
      res.json(loginCheck);
    } catch (error) {
      logger.error(`Error during login: ${error.message}`);
      next(error);
    }
  },
};

module.exports = { authController };
