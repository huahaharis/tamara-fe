import React, { useEffect, useState } from "react";
import CardCertificate from "./components/Card";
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

function Sertifikat() {
  const { Search } = Input;
  const onSearch = (value) => console.log(value);
  const [item, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dataTableCertificate, setDataTableCertificate] = useState(null);
  const [dataTableRevoke, setDataTableRevoke] = useState(null);
  const [totalItemCertificate, setTotalItemCertificate] = useState(0);
  const [totalItemRevoke, setTotalItemRevoke] = useState(0);
  const [litmit, setLimit] = useState(5);
  const [search, setSearch] = useState(undefined);
  const [page, setPage] = useState(1);
  const [toggleRefresh, setToggleRefresh] = useState(false);

  useEffect(() => {
    fetchCertificate();
    fetchRevoke();
  }, [page, toggleRefresh]);
  async function fetchCertificate() {
    setLimit(5);
    setLoading(true);
    const response = await MasterCertificate.getListCertificate(
      page,
      litmit,
      search
    );
    console.log(response);
    setDataTableCertificate(response.data.data.content);
    setTotalItemCertificate(response.data.data.totalElements);
    setLoading(false);
  }
  async function fetchRevoke() {
    setLimit(5);
    setLoading(true);
    const response = await MasterCertificate.getRevokeCertificate(
      page,
      litmit,
      search
    );
    console.log(response);
    setDataTableRevoke(response.data.data.content);
    setTotalItemRevoke(response.data.data.totalElements);
    setLoading(false);
  }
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
          <div className="content w-full" style={{ marginLeft: "3%" }}>
            <Tabs>
              <Tabs.TabPane tab="My Certificate" key="my Certificate">
                <div className="flex flex-nowrap flex-1 flex-row-reverse  ">
                  <div className="flex">
                    <Button>All</Button>
                    <Button> Award</Button>
                    <Button>Attendance</Button>
                    <Button>Appreciation</Button>
                    <Button>Participation</Button>
                    <Button>Completion</Button>
                  </div>
                </div>
                <Row>
                  {dataTableCertificate &&
                    dataTableCertificate.map((item) => {
                      return (
                        <>
                          <Col span={8} className="p-3">
                            <Card>
                              <div className="flex">
                              {item.event.masterEvent.image}
                                {item.event.name} valid untill{" "}
                                {item.event.endDate}
                              </div>
                            </Card>
                          </Col>
                        </>
                      );
                    })}
                </Row>
              </Tabs.TabPane>

              <Tabs.TabPane tab="Revoked" key="My Reward">
                <div className="flex flex-nowrap flex-1 flex-row-reverse  ">
                  <div className="flex">
                    <Button>All</Button>
                    <Button> Award</Button>
                    <Button>Attendance</Button>
                    <Button>Appreciation</Button>
                    <Button>Participation</Button>
                    <Button>Completion</Button>
                  </div>
                </div>
                <Row>
                  {dataTableRevoke &&
                    dataTableRevoke.map((item) => {
                      return (
                        <Col span={8} className="p-3">
                          <Card>
                            <div className="flex">
                              {item.event.masterEvent.image}
                              {item.event.name} revoke on {item.event.endDate}
                            </div>
                          </Card>
                        </Col>
                      );
                    })}
                </Row>
              </Tabs.TabPane>
            </Tabs>
          </div>
          <div className="fixed flex right-12 mr-5">
            <Space direction="vertical" className="mt-2">
              <Search
                placeholder="input search text"
                onSearch={onSearch}
                style={{
                  width: 200,
                }}
              />
            </Space>
          </div>
        </div>
        <div className="fixed bottom-0 w-full">
          <div style={{marginLeft:"25%"}}>
            <Pagination defaultCurrent={1} total={1000} />
          </div>
        </div> 
      </div>
    </>
  );
}
export default Sertifikat;
