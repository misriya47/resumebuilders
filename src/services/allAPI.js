import commonAPI from "./commonAPI";
import BASEURL from "./server_url";



// ADD RESUME-POST    :   called by step component

export const addResumeAPI=async(resume)=>{
    return await commonAPI('POST',`${BASEURL}/resume`,resume)
}
// EDIT RESUME-PUT
export const editResumeAPI=async(id,resume) => {
    return await commonAPI('PUT',`${BASEURL}/resume/${id}`,resume)
}
// ADD HISTORY-POST
export const addDownloadHistoryAPI=async(resume)=>{
    return await commonAPI('POST',`${BASEURL}/history`,resume)
}
// GET HISTORY-GET
export const getAllHistoryAPI=async()=>{
    return await commonAPI('GET',`${BASEURL}/history`,{})
}
// DELETE HISTORY-DELETE
export const deleteHistoryAPI = async(id) => {
    return await commonAPI('DELETE',`${BASEURL}/history/${id}`,{})
}

// GET RESUME ID - GET
export const getResumeIdAPI = async (id) => {
  return await commonAPI("GET", `${BASEURL}/resume/${id}`, "")
}
