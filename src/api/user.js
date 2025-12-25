import request from '@/utils/request'

// 注册接口
// export const userRegisterService = ({ username, password }) =>
// request.post('/user/register', { username, password })
export const userRegisterService = (registerData) => {
  const params = new URLSearchParams()
  for (let key in registerData) {
    params.append(key,registerData[key]);
  }
  return request.post('/user/register', params)
}

// 登录接口
export const userLoginService = (loginData) => {
  const params = new URLSearchParams()
  for (let key in loginData) {
    params.append(key, loginData[key]);
  }
  return request.post('/user/login', params)
}

// 获取个人信息
export const getUserInfoService = () => {
  return request.get('/user/userInfo')
}

// 修改个人信息
export const updateUserInfoService = (userInfoData) =>
  request.put('/user/update', userInfoData)

// 上传头像
export const userAvatarUploadService = (avatarUrl) => {
  const params = new URLSearchParams()
  params.append('avatarUrl', avatarUrl)
  return request.patch('/user/updateAvatar', params)
}

// 更新密码
export const userUpdatePassService = (passwordData) =>
  request.patch('/user/updatePwd', passwordData)
