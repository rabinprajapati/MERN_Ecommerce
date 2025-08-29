const authCheck = (req, res, next) => {
  console.log("in auth middleware");
  next();
};

module.exports = authCheck;
