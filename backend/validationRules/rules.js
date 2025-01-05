const registrationRules = {
  fname: "required|min:3|max:255",
  lname: "required|min:3|max:255",
  email: "required|email",
  password: "required|min:8|max:255",
  mobile: "required|integer",
};

const loginRules = {
  email: "required|min:3|max:255",
  password: "required|min:8|max:255",
};
const productRules = {
  product_name: "required|min:3",
  price: "required|numeric|min:0"
}

const categoryRule={
  name:"required|min:2"
}

module.exports = { registrationRules, loginRules, productRules ,categoryRule};
