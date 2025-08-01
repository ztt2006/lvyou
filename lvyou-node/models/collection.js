// 第一步
const mongoose = require("mongoose");
mongoose.pluralize(null); //去掉集合后面的s
const { Schema, model } = mongoose;
const versionKey = { versionKey: false };
// 第二步
//用户账号表
const UserSchema = new Schema(
  {
    email: {
      type: String,
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      select: false, //私密，不会返回给前端
      default: "", //默认值
    },
    uid: {
      type: String,
      unique: true,
      default: () => new Date().getTime(),
    },
    avatarUrl: {
      type: String,
      default:
        "https://diancan-1252107261.cos.accelerate.myqcloud.com/lvyou/avatarurl.png",
    },
    nickname: {
      type: String,
      default: "用户",
      trim: true,
    },
    gender: {
      type: String,
      default: "男",
    },
    birthday: {
      type: String,
      default: "",
    },
    age: {
      type: String,
      default: "",
    },
    city: {
      type: String,
      default: "",
    },
    backdrop: {
      type: String,
      default:
        "https://diancan-1252107261.cos.accelerate.myqcloud.com/lvyou/user-backdrop.jpg",
    },
    my_tags: {
      type: Array,
      default: [],
    },
  },
  versionKey
);

// 第三步
module.exports = {
  modelUser: model("user", UserSchema),
};
