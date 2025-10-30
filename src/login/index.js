// 1.体验webpack打包过程
// 准备项目
import { checkPhone, checkCode } from "../utils/check.js"
console.log(checkPhone('13511878231'))
console.log(checkCode('13511878231'))

// 准备打包环境
// npm i webpack webpack-cli --save-dev
// 在package.json中配置 "build":"webpack" 是其能在当前项目中生效

// 运行自定义命令 npm run build

// ------------------------------------------------------------------------

// 2.修改webpack打包入口和出口
// 新建webpack.config.js 并配置文件
// 运行 npm run build

// ------------------------------------------------------------------------

// 3.用户登录 长度判断案例
// 准备html (publi/login.html)
// 编写 js 
// document.querySelector('.btn').addEventListener('click',()=>{
//   const phone = document.querySelector('.login-form [name=mobile]').value
//   const code = document.querySelector('.login-form [name=code]').value

//   if(!checkPhone(phone)){
//     console.log('手机号长度必须是11位')    
//     return
//   }

//   if(!checkCode(code)){
//     console.log('验证码长度必须是6位')    
//     return
//   }

//   console.log('提交到服务器登录....')  
// })

// 打包js代码
// npm run build

// ------------------------------------------------------------------------

// 4.使用 html-webpack-plugin 插件生成 html 网页文件
// 下载插件 npm i html-webpack-plugin --save-dev

// webpack.config.js 配置文件

// npm run build

// ------------------------------------------------------------------------

// 5.打包css代码
// 准备css代码 并引入到js中
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'

// 下载包 npm i css-loader style-loader --save-dev
// npm i bootstrap

// webpack.config.js 配置文件

// npm run build

// ------------------------------------------------------------------------

// 6.优化 提取css代码到单独的css文件中
// 下载包 npm i mini-css-extract-plugin --save-dev

// webpack.config.js 配置文件

// npm run build

// ------------------------------------------------------------------------

// 7.优化 压缩css代码
// 下载包 npm i css-minimizer-webpack-plugin --save-dev

// webpack.config.js 配置文件

// npm run build

// ------------------------------------------------------------------------

// 8.打包less代码
// 引入到js中
import './index.less'

// 下载包 npm i less less-loader --save-dev

// webpack.config.js 配置文件

// npm run build

// ------------------------------------------------------------------------

// 9.打包资源模块(图片处理)
// 以下操作为图片小于8kb
import imgObj from './assets/logo.png'
const theImg = document.createElement('img')
theImg.src = imgObj
document.querySelector('.login-wrap').appendChild(theImg)

// webpack.config.js 配置文件

// npm run build

// ------------------------------------------------------------------------

// 10.完成登录功能
// 下载包 npm i axios

// 编写request.js , alert.js

// 导入
import myAxios from '../utils/request.js'
import { myAlert } from '../utils/alert.js'
document.querySelector('.btn').addEventListener('click', () => {
  const phone = document.querySelector('.login-form [name=mobile]').value
  const code = document.querySelector('.login-form [name=code]').value

  if (!checkPhone(phone)) {
    myAlert(false, '手机号长度必须是11位')
    console.log('手机号长度必须是11位')
    return
  }

  if (!checkCode(code)) {
    myAlert(false, '验证码长度必须是6位')
    console.log('验证码长度必须是6位')
    return
  }

  myAxios({
    url: '/v1_0/authorizations',
    method: 'POST',
    data: {
      mobile: phone,
      code: code
    }
  }).then(res => {
    myAlert(true, '登录成功')
    localStorage.setItem('token', res.data.token)
    location.href = '../content/index.html'
  }).catch(error => {
    myAlert(false, error.response.data.message)
  })
})

// npm run build

// ------------------------------------------------------------------------

// 11.配置开发环境
// 下载包 npm i webpack-dev-server --save-dev

// 在package.json中配置

// webpack.config.js 配置文件

// npm run dev

// 注意1：webpack-dev-server 借助 http 模块创建 8080 默认 web 服务
// 注意2：默认以 public 文件夹作为服务器根目录 默认访问其中的 index.html
// 注意3：webpack-dev-server 根据配置，打包相关代码在内存中，以 output.path 的值作为服务器的根目录

// ------------------------------------------------------------------------

// 12.打包模式设置
// development：调试代码，实时加载，模块热替换（快）
// production：压缩代码，资源优化，更轻量等（小）

// 在 package.json 中设置mode

// ------------------------------------------------------------------------

// 13.webpack 环境下区分两种模式
// 开发模式：style-loader 内嵌 css 代码在 js 中，让热替换更快
// 生产模式：提取 css 代码，让浏览器缓存和并行下载 js 和 css 文件

// 下载包 npm i cross-env --save-dev

// package.json中配置 NODE_ENV

// webpack.config.js 中 加入 process.env.NODE_ENV === 'development' ? 'style-loader' : MiniCssExtractPlugin.loader 判断

// ------------------------------------------------------------------------

// 14.前端-注入环境变量
// webpack.config.js中配置 const webpack = require(webpack)

// 前端项目代码中，开发模式下打印语句生效，生产模式下打印语句失效
if (process.env.NODE_ENV === 'production') {
  console.log = function () { }
}
console.log('开发模式下好用，生产模式下失效')

// ------------------------------------------------------------------------

// 15.source-map 调试代码
// webpack.config.js 中配置

// ------------------------------------------------------------------------

// 16.路径解析别名设置
// webpack.config.js配置

import youAxios from '@/utils/request.js'
console.log(youAxios)

// ------------------------------------------------------------------------

// 17.第三方库使用 CDN 加载引入
// 在 html 中引入第三方库的 CDN 地址并用模板语法判断

// 配置 webpack.config.js

// ------------------------------------------------------------------------

// 18.多页面打包
// 准备源码（html，css，js）放入相应位置，并改用模块化语法导出
// 下载 form-serialize 包并导入到核心代码中使用（略过）
// 配置 webpack.config.js 多入口和多页面的设置