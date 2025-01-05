let response = {
  Registration_Failed: {
    code: "BE_01",
    message: "Registration Failed",
  },
  Registration_Success: {
    code: "BE_02",
    message: "Registration Success",
  },
  Login_Success: {
    code: "BE_03",
    message: "Login Successful",
  },
  Login_Failed: {
    code: "BE_04",
    message: "Login Failed",
  },
  User_Not_Found: {
    code: "BE_05",
    message: "check Email or Password",
  },
  Product_Added: {
    code: "BE_06",
    message: "Product Added",
  },
  Product_Deleted: {
    code: "BE_07",
    message: "Product Deleted"
  },
  Product_Updated: {
    code: "BE_08",
    message: "Product Updated"
  },
  Product_Not_Found: {
    code: "BE_09",
    message: "Product Not Found",
  },
  Product_Exists: {
    code: "BE_10",
    message: "Product already exist within same category"
  },
  Token_Expires: {
    code: "BE_10",
    message: "Token Expired",
  },
  Category_Added: {
    code: "BE_11",
    message: "Category Added"
  },
  Category_Exists: {
    code: "BE_12",
    message: "Category Exists"
  },
  Category_List_Fetched: {
    code: "BE_13",
    message: "Category List Fetched"
  },
  Category_Not_Found: {
    code: "BE_14",
    message: "Category Not Found"
  },
  Category_Updated: {
    code: "BE_15",
    message: "Category Updated"
  },
  Category_Deleted: {
    code: "BE_16",
    message: "CategoryDeleted"
  },
  User_already_exist:{
    code : "BE_17",
    message: "User already exist"
  }

};

module.exports = response;
module.exports.failed = function (key, value) {
  let returnResponse = response[key] == undefined ? {} : response[key];
  returnResponse.status = false;
  returnResponse.statusCode = 400;
  returnResponse.results = value;
  returnResponse.statusMessage = "FAILED";
  return returnResponse;
};

module.exports.success = function (key, value) {
  let returnResponse = response[key] == undefined ? {} : response[key];
  returnResponse.status = true;
  returnResponse.statusCode = 200;
  returnResponse.results = value;
  returnResponse.statusMessage = "SUCCESS";
  return returnResponse;
};

module.exports.nullValue = function (key, value) {
  let returnResponse = response[key] == undefined ? {} : response[key];
  returnResponse.status = false;
  returnResponse.statusCode = 400;
  returnResponse.results = value;
  returnResponse.statusMessage = "NULL";
  return returnResponse;
};
