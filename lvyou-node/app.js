const Koa = require("koa");
const app = new Koa();

const json = require("koa-json"); //用于将http响应的数据转换为json格式
const bodyParser = require("koa-bodyparser"); //用于解析请求体
const Router = require("@koa/router"); //用于路由处理
const cors = require("@koa/cors"); //用于处理跨域请求
const mongoose = require("mongoose"); //用于连接MongoDB数据库
const {addAliases} = require('module-alias')
const dotenv = require('dotenv')
dotenv.config()
// 配置别名
addAliases({
    '@':__dirname
})
// 数据库地址
const { BASE_URL } = require("@/config/Account"); //引入数据库配置
// 统一返回给前端的接口数据格式：中间件
const responseHandler = require("@/config/result");
// 捕获错误的中间件
const errorHandler = require("@/config/abnormal");
// 创建路由实例
const router = new Router();

app.use(cors());
app.use(json());
app.use(bodyParser());
app.use(responseHandler);
app.use(errorHandler);
// 连接MongoDB数据库

mongoose
  .connect(BASE_URL)
  .then((res) => {
    console.log("数据库连接成功");
  })
  .catch((err) => {
    console.error("数据库连接失败", err);
  });

  // --------------接口---------------
  const login = require('./router/user/index')

  router.use('/apif',login)

app.use(router.routes()).use(router.allowedMethods());
app.listen(3000, () => {
  console.log("服务器启动成功，端口号为3000");
});
