import axios from 'axios'

export default function request(options={}){
    const {
        type = 'GET',
        url = '',
        data = {} ,
        async = true
    } = options

    const method = type.toUpperCase()
    const config = {
        method,
        url,
        timeout: 10000
    }

    if(method === 'GET'){
        config.params = data
    } else if(method === 'POST'){
        config.data = data
    } else {
        return Promise.reject('error type')
    }
    return axios(config)
}