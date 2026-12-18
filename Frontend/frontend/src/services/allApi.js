import apiService from "../API/apiService";

// register api : called by auth component when register button clicked
export const registerAPI = async (userData) => {
    return await apiService("POST", "/register", userData)
}

// register api : called by auth component when login button clicked
export const loginAPI = async (userData) => {
    return await apiService("POST", "/login", userData)
}

// google login api : 
export const googleLoginAPI = async (userData) => {
    return await apiService("POST", "/google-login", userData)
}

// google login api : 
// export const userEditAPI = async (userData) => {
//     return await apiService("PUT", "/user/id", userData)
// }

