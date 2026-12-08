import axiosInstance from "./axiosInstance";

const apiService = async (httpMethode,URL,reqBody,reqHeader)=>{
    const reqConfig = {
        method:httpMethode,
        url,
        data:reqBody,
        headers:reqHeader
    }
    try {
        const response = await axiosInstance(reqConfig)
        return response
    } catch (error) {
        return error
    }
}

export default apiService