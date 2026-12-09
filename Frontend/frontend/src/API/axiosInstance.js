import axios from "axios"

const axiosInstance = axios.create({
    baseURL: "http://localhost:3000",
    timeout: 5000
})

// global error handling

axiosInstance.interceptors.response.use(
    (response) => {
        console.log("API response Received");
        return response
    },
    (error) => {
        if (error.response) {
            const status = error.response.status
            if (status == 401) {
                console.log("unauthorized");
            } else if (status == 404) {
                console.log("resource not found");
            } else if (status == 500) {
                console.log("server error");
            }else if (error.request) {
                return error.request
            } else {
                console.log("error", error.message);
            }
        }
        return Promise.reject(error)

    }
)

export default axiosInstance