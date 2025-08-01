const nodemailer = require("nodemailer");
const smtpTransport = require("nodemailer-smtp-transport");
const { saveCode } = require("./genCode");

// 生成6位随机验证码
const randomCode = () => {
  let code = "";
  for (let i = 0; i < 4; i++) {
    code += parseInt(Math.random() * 10);
  }
  return code;
};
 
// 初始化设置
const transport = nodemailer.createTransport(
  smtpTransport({
    host: "smtp.qq.com", // 服务 用qq邮箱
    port: 465, // smtp端口 默认无需改动
    secure: true,
    auth: {
      user: "2743537306@qq.com", // 用户名
      pass: process.env.SMTP_CODE, // SMTP授权码
    },
  })
);
 
const email_reg  = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
// 发送短信验证码
const sendEmailCode = (email) => {
  return new Promise((resolve, reject) => {
    if (email_reg.test(email)) {
      //邮箱验证通过
      const verificationCode = randomCode();
      // 保存验证码
      saveCode(email, verificationCode);
      
      transport.sendMail(
        {
          from: "2743537306@qq.com", // 发件邮箱，发件邮箱,和初始化代码中的user一样
          to: email, // 收件人
          subject: "验证你的电子邮件", // 标题
          html: `
          <p>你好！</p>
          <p>您正在使用XXXXXXXXX系统</p>
          <p>你的验证码是：<strong style="color: #ff4e2a;">${verificationCode}</strong></p>
          <p>***该验证码3分钟内有效***</p>`, // html 内容
        },
        function (err, data) {
          if (err) {
            console.log("发送验证码失败！", err);
            reject("sendCode error");
            transport.close(); //关闭连接池
          } else {
            console.log("邮件发送成功！");
            resolve({ success: true, code: verificationCode });
            transport.close(); //关闭连接池
          }
        }
      );
    } else {
      console.log("邮箱格式错误！");
      reject("emailFormat error");
    }
  });
};

module.exports = {sendEmailCode}