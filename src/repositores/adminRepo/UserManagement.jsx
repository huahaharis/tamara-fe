import CallApi from "../../services/Request-Helper";
const API_BASE = `${process.env.REACT_APP_BASE}api/v1`;

const getUserManagement = async (page = 0, size = 10) => {
    const url = `${API_BASE}/user/list-user?page=${page}&size=${size}`;

    const response = await CallApi({ url, method: "GET" });
    return response;
}

const getUserPending = async (page = 0, size = 10) => {
  const url = `${API_BASE}/user/list-user-pending?page=${page}&size=${size}`;

  const response = await CallApi({ url, method: "GET" });
  return response;
}

const adminInviteUser = async (data) => {
  const url = `${API_BASE}/register/add`;

  const response = await CallApi({ url, method: "POST", data });
  return response;
}

const adminResendInvite = async (data) => {
  const url = `${API_BASE}/register/send-email`;

  const response = await CallApi({ url, method: "POST", data });
  return response;
}

const adminEditUser = async (data) => {
  const url = `${API_BASE}/user`;

  const response = await CallApi({ url, method: "PUT", data });
  return response;
}

const MasterUserManagementRepo = {
  getUserManagement,
  getUserPending,
  adminInviteUser,
  adminResendInvite,
  adminEditUser
}

export default MasterUserManagementRepo