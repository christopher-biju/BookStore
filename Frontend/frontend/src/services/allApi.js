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

// user edit  api : called when edit component when update button is clicked
export const userUpdateAPI = async (userId,userData) => {
    return await apiService("PUT", `/user/${userId}`, userData)
}

// add Book api : called when 
export const addBookAPI = async (bookDetails) => {
    return await apiService("POST", `/books`, bookDetails)
}

