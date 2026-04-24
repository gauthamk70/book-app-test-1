import commonAPI from './commonAPI'
import { server_url } from './serverURL'

// register API
export const registerAPI= async(reqBody)=>{
    return await commonAPI("POST",`${server_url}/register`,reqBody)
}

// login API
export const loginAPI= async(reqBody)=>{
    return await commonAPI("POST",`${server_url}/login`,reqBody)
}

// google login API
export const googleLoginAPI= async(reqBody)=>{
    return await commonAPI("POST",`${server_url}/google-login`,reqBody)
}

// addBookApi
export const addBookAPI= async(reqBody,reqHeader)=>{
    return await commonAPI("POST",`${server_url}/user/add-book`,reqBody,reqHeader)
}

// get home books API
export const getHomeBooksAPI= async()=>{
    return await commonAPI("GET",`${server_url}/home-books`,{})
}

// get all books API
export const getAllBooksAPI= async(reqHeader,searchKey)=>{
    return await commonAPI("GET",`${server_url}/all-books?search=${searchKey}`,{},reqHeader)
}

// get user books API
export const getUserProfileBooksAPI= async(reqHeader)=>{
    return await commonAPI("GET",`${server_url}/user-books`,{},reqHeader)
}

// get user purchased API
export const getUserPurchasedAPI= async(reqHeader)=>{
    return await commonAPI("GET",`${server_url}/user-books/buy`,{},reqHeader)
}

// view book
export const viewBookAPI= async(id,reqHeader)=>{
    return await commonAPI("GET",`${server_url}/view/${id}`,{},reqHeader)
}

// edit user 
export const editUserAPI= async(id,reqBody,reqHeader)=>{
    return await commonAPI("PUT",`${server_url}/user/${id}/edit`,reqBody,reqHeader)
}

// admin- get all books API
export const getAllAdminBooksAPI=async(reqHeader)=>{
       return await commonAPI("GET",`${server_url}/admin/all-books`,{},reqHeader) 
}

// admin- get all users API
export const getAllAdminUsersAPI=async(reqHeader)=>{
       return await commonAPI("GET",`${server_url}/admin/all-users`,{},reqHeader) 
}

// admin- Update book status API
export const getUpdateBookStatusAPI=async(id,reqHeader)=>{
       return await commonAPI("PUT",`${server_url}/admin/${id}/update`,{},reqHeader) 
}

// romove books user 
export const removeBooksAPI= async(id,reqHeader)=>{
    return await commonAPI("DELETE",`${server_url}/user/${id}/delete`,{},reqHeader)
}

// make payment API 
export const makePaymentAPI= async(id,reqHeader)=>{
    return await commonAPI("PUT",`${server_url}/user/${id}/buy`,{},reqHeader)
}