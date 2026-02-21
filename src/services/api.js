import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器 - 添加 token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器 - 处理错误
api.interceptors.response.use(
  (response) => {
    // 保存 token
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response;
  },
  (error) => {
    if (error.response) {
      switch (error.response.status) {
        case 401:
          error.message = '未授权，请重新登录';
          localStorage.removeItem('token');
          break;
        case 403:
          error.message = '没有权限访问';
          break;
        case 404:
          error.message = '请求的资源不存在';
          break;
        case 500:
          error.message = '服务器内部错误';
          break;
        default:
          error.message = error.response.data?.message || '请求失败';
      }
    } else {
      error.message = '网络错误，请检查网络连接';
    }
    return Promise.reject(error);
  }
);

// 用户登录
export const login = async (username, password) => {
  const response = await api.post('/user/login', { username, password });
  return response.data;
};

// 用户注册
export const register = async (userData) => {
  const response = await api.post('/user/register', userData);
  return response.data;
};

// 找回密码 - 发送验证码
export const sendResetCode = async (email) => {
  const response = await api.post('/user/verify/send', {
    type: 'email',
    destination: email,
  });

  // 后端会实际发送邮件，返回 success: true
  if (response.success) {
    return { success: true, message: response.message };
  } else {
    throw new Error(response.message || '发送验证码失败');
  }
};

// 找回密码 - 重置密码
export const resetPassword = async (email, code, newPassword) => {
  const response = await api.post('/user/reset-password', {
    email,
    code,
    newPassword,
  });
  return response.data;
};

// 检查用户信息
export const getUserInfo = async () => {
  const response = await api.get('/user/info');
  return response.data;
};

// 用户登出
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('userInfo');
};

export default api;
