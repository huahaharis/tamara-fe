import axios from "axios";

export default async function CallApi({ url, method, data, type }) {
  // get token:
  let headers = {};

  let token = localStorage.getItem('token') || null;

  if (type) {
    // if the data upload with form data
    headers = {
      Accept: "*/*",
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "multipart/form-data"
    };
  } else {
    headers = {
      Accept: "application/json",
      authorization: token ? `bearer ${ token }` : '',
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "application/json"
    };
  }

  const response = await axios({ url, method, data, headers }).catch(
    (err) => err.response
  );

  // update response handling

  // end of response handling

  return response;
}
