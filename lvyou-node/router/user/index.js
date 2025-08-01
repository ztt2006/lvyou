const Router = require("@koa/router");
const { modelUser } = require("@/models/collection");
const {Login,Vercode,Emailregistration} = require('@/config/valiData')
const {sendEmailCode} = require('@/msgCode/sendEmail')
const {verifyCode} = require('@/msgCode/genCode')
const router = new Router();

router.post("/login", async (ctx) => {
  const {mobile,password} = ctx.request.body
  Login(mobile,password)
  console.log(mobile,password);
  
});

// 小程序端：发送验证码
router.post("/vercode", async (ctx) => {
  const {email} = ctx.request.body
  Vercode(email)
  try {
    const res = await sendEmailCode(email)
    console.log(res);
    if(res.success){
      ctx.send('SUCCESS',200,{message:'验证码发送成功'})
    }else{
      ctx.send('ERROR',422,{message:'验证码发送失败'})
    }
  } catch (error) {
    ctx.body = {
      code: 500,
      msg: error || '验证码发送失败',
      data: {
        success: false
      }
    }
  }
});


// 小程序端：邮箱，验证码登录
router.post('/mobile-registration',async ctx=>{
  const {email,code} = ctx.request.body
  Emailregistration(email,code)
  // 验证验证码是否正确
  const isValid = verifyCode(email, code)
  // 判断用户之前是否已有账号
  const res = await modelUser.find({email},{email:false,my_tags:false})
  console.log(res);
  if(res.length > 0){

  }else{
    const nickname = '用户_' + email.split('@')[0].slice(-4)
    await modelUser.create({email,nickname})
  }
  
})

module.exports = router.routes();
