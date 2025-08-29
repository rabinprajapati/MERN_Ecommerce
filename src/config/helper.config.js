const randomString = (len = 100) => {
  const chars = "0123456789abcdefghijklmnopqrstuvwxyz";
  const length = chars.length;
  let random = "";
  for (i = 0; i < len; i++) {
    const posn = Math.ceil(Math.random() * (length - 1));
    random += chars[posn];
  }
  return random;
};

module.exports = { randomString };
