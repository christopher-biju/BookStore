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
export const userUpdateAPI = async (userId, userData) => {
    return await apiService("PUT", `/user/${userId}`, userData)
}

// add Book api : called when 
export const addBookAPI = async (bookDetails) => {
    return await apiService("POST", `/books`, bookDetails)
}

// get home Book api : called by home component when page loads
export const getHomePageBookAPI = async () => {
    return await apiService("GET", `/home-books`, {})
}

// get all books called when books page load
export const getAllBooksAPI = async () => {
    return await apiService("GET", `/all-books`, {})
}

// get all user uploaded books called by upload book compoments
export const getAllUserBooksAPI = async () => {
    return await apiService("GET", `/user-books`, {})
}
