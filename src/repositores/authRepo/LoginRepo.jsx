import CallApi from "../../services/Request-Helper";
const API_BASE = `${process.env.REACT_APP_BASE}api/v1`;

const loginUser = async ({email, password}) => {
    const url = `${API_BASE}/login-user`;

    const data = { email, password }
    const response = await CallApi({ url, method: "POST", data });
    return response;
}

const forgotPassword = async ({email, urlFe}) => {
    const url = `${API_BASE}/forget-password/send`;

    const data = { email, urlFe }
    const response = await CallApi({ url, method: "POST", data });
    return response;
}

const changePassword = async ({email, newPassword, confirmNewPassword}) => {
    const url = `${API_BASE}/forget-password/change-password`;

    const data = { email, newPassword, confirmNewPassword }
    const response = await CallApi({ url, method: "POST", data });
    return response;
}

const AuthRepo = {
    loginUser,
    forgotPassword,
    changePassword
}

export default AuthRepo