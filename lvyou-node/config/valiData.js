const result = require("@/config/handle");
// 校验为undefined
function unDefined(arrAy) {
  arrAy.forEach((item) => {
    if (item === undefined) {
      throw new result("参数填写错误，请检查字段名", 400);
    }
  });
}

// 校验为空数据
function nullValue(arrAy) {
  arrAy.forEach((item) => {
    if (typeof item.value === "string") {
      if (item.value.trim() === "") {
        throw new result(item.tips, 422);
      }
    }
  });
}

//  邮箱
const emailver = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
// 密码校验:6-20为数字和字母结合
const passwordver = /^(?=.*[a-zA-Z])(?=.*\d).{6,20}$/;

// 登录校验
const Login = (mobile, password) => {
  unDefined([mobile, password]);
  nullValue([
    { value: mobile, tips: "请输入手机号码" },
    { value: password, tips: "请输入密码" },
  ]);
};

// 发送验证码校验
// 登录校验
const Vercode = (email) => {
  unDefined([email]);
  nullValue([{ value: email, tips: "请输入邮箱" }]);
  // 校验邮箱格式
  if (!emailver.test(email)) {
    throw new result("邮箱格式错误", 422);
  }
};

// 小程序端：邮箱，验证码登录
const Emailregistration = (email, code) => {
  unDefined([email, code]);
  nullValue([
    { value: email, tips: "请输入邮箱" },
    { value: code, tips: "请输入验证码" },
  ]);
  // 校验邮箱格式
  if (!emailver.test(email)) {
    throw new result("邮箱格式错误", 422);
  }
};

module.exports = {
  Login,
  Vercode,
  Emailregistration,
};
