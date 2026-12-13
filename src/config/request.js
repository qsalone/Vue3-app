import axios from 'axios'

// 1. 创建实例：统一配置 baseURL 和超时
const instance = axios.create({
  baseURL: '/',        // 以后换成真实后端，只改这一行
  timeout: 10000       // 10 秒超时
})

// 2. 响应拦截器：成功时直接返回 data，失败时统一成可读的错误信息
instance.interceptors.response.use(
  (response) => response.data,
  (error) => {
    let message = '网络异常，请稍后重试'
    if (error.code === 'ECONNABORTED') {
      message = '请求超时，请检查网络'
    } else if (error.response) {
      message = `请求失败（${error.response.status}）`
    }
    return Promise.reject(new Error(message))
  }
)

export default function request(options = {}) {
  const { type = 'GET', url = '', data = {} } = options
  const method = type.toUpperCase()

  if (method !== 'GET' && method !== 'POST') {
    return Promise.reject(new Error(`不支持的请求类型：${method}`))
  }

  const config = { method, url }
  if (method === 'GET') {
    config.params = data      // GET 参数拼在 URL 上
  } else {
    config.data = data        // POST 参数放请求体
  }

  return instance(config)
}