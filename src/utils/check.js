//封装校验手机号长度和验证码长度的函数
export const checkPhone = phone => phone.lenght === 11
export const checkCode = code => code.lenght === 6