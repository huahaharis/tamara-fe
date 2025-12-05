import CallApi from "../../services/Request-Helper";
import { createSearchParams } from "../../utils/utils";
const API_BASE = `${process.env.REACT_APP_BASE}api/v1`;
const getListCertificate = async (page = 0, size = 10, name = undefined) => {
    let params = {
        page: page,
        size: size
    }
    if (typeof name != 'undefined' && name.length) {
        params['name'] = name
    }
    const url = `${API_BASE}/issued-certificate/user?${createSearchParams(params)}`;

    const response = await CallApi({ url, method: "GET" });
    return response;
}
const getRevokeCertificate = async (page = 0, size = 10, name = undefined) => {
  let params = {
      page: page,
      size: size
  }
  if (typeof name != 'undefined' && name.length) {
      params['name'] = name
  }
  const url = `${API_BASE}/issued-certificate/user-revoke?${createSearchParams(params)}`;

  const response = await CallApi({ url, method: "GET" });
  return response;
}


const MasterCertificate = {
    getListCertificate,
    getRevokeCertificate
}

export default MasterCertificate