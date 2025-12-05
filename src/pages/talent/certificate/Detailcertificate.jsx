import React, { useEffect } from "react";
import { useState } from "react";
import {
  Button,
  Tabs,
  Card,
  Col,
  Row,
  Modal,
  Input,
  Space,
  Pagination,
} from "antd";
import Header from "../../../assets/images/header.png";
import MasterCertificate from "../../../repositores/adminRepo/CertificateRepo";

const CertificateDetail = () => {
  const { Search } = Input;
  const onSearch = (value) => console.log(value);
  const [item, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dataTable, setDataTable] = useState(null);
  const [totalItem, setTotalItem] = useState(0);
  const [litmit, setLimit] = useState(5);
  const [search, setSearch] = useState(undefined);
  const [page, setPage] = useState(1);
  const [toggleRefresh, setToggleRefresh] = useState(false);
  useEffect(() => {
    async function fetchData() {
      setLimit(5);
      setLoading(true);
      const response = await MasterCertificate.getListCertificate(
        page,
        litmit,
        search
      );
      console.log(response);
      setDataTable(response.data.content);
      setTotalItem(response.data.totalElements);
      setLoading(false);
    }
    fetchData();
  }, [page, toggleRefresh]);
  return (
    <>
      <div className="w-full">
        <div className="header mt-0 m-0 ">
          <img src={Header} style={{ width: "100%", height: "185px" }} />
          <h3
            style={{
              position: "absolute",
              color: "white",
              top: "0px",
              padding: "45px",
              fontWeight: "bold",
              fontSize: "40px",
            }}
          >
            Certificates
          </h3>
        </div>
        <div className="flex">
            {item.image}
        </div>
        <div className="flex flex-nowrap flex-1 flex-row-reverse">
            {item.title}
        </div>
      </div>
    </>
  );
}

export default CertificateDetail;
