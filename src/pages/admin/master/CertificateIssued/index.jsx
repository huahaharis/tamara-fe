import React, { useEffect, useState,useRef } from 'react';
import { Tabs, ConfigProvider, Form, Spin } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import TitleMaster from '../../componets_global/TitleMaster';
import CertificateIssuedTable from './components/Table';
import ModalCertificateIssued from './components/Modal';
import Alert from '../../componets_global/Alert';
import {
    resetStateForm,
    resetStatusFeedback,
    getAllCertificateIssued,
    getOneCertificateIssued,
    revokeCertififcate,
    previewCertificate,
    searchCertificate,
} from '../../../../features/certificateIssuedSlice';
import ActionBarMaster from '../../componets_global/ActionBarMaster';

const CertificateIssued = () => {

    const [formAnt] = Form.useForm();
    const dispatch = useDispatch();

    let typeAlert = useRef();
    const [openModal, setModal] = useState(false);
    const [activeTab, setActiveTab] = useState("issued");
    const [viewDetail, setViewDetail] = useState(false);
    const [searchInput, setSearchInput] = useState("");
    const {
        isLoading,
        isAlert,
        isSuccess,
        isError,
        message,
        issuedData,
        revokedData,
        formDetails,
    } = useSelector(state => state.certificateIssued)
    
    const handleCancelModal = () => {
        setModal(false);
        setViewDetail(false);
    };

    const handleCloseAlert = () => {
        dispatch(resetStatusFeedback());
    }

    const changeActiveTab = (value) => {
        setActiveTab(value)
        dispatch(resetStatusFeedback);
        dispatch(getAllCertificateIssued(value.toUpperCase()));
    };

    const openRevoke = async(id) => {
        dispatch(getOneCertificateIssued(id));
        setModal(true);
        if (activeTab === "issued") setViewDetail(false);
        if (activeTab === "revoke") setViewDetail(true);
           
    };

    const submitRevoke = () => {
        dispatch(revokeCertififcate({
            id: formDetails.key,
            revokeReason: formDetails.reason
        }))
        formAnt.resetFields();
        dispatch(resetStateForm);
        handleCancelModal();
        dispatch(getAllCertificateIssued(activeTab.toUpperCase()));
    };

    const handlePreview = (id) => {
        dispatch(previewCertificate(id));
    };

    const actionSearch = () => {
        const input = {
            keyword: searchInput,
            status: activeTab.toUpperCase()
        }
        dispatch(searchCertificate(input));        
    };

    const setKeyword = (value) => {
        setSearchInput(value);
    }
    
    useEffect(() => {
        dispatch(getAllCertificateIssued(activeTab.toUpperCase()));
    },[]);

    useEffect(() => {
        if (isAlert ) {
            if (isError) typeAlert.current = "error"
            else if (isSuccess) typeAlert.current ="success"
        }
    },[isAlert]);

    const items = [
        {
            key: 'issued',
            label: <h1 className='font-semibold' >Issued</h1>,
            children:<CertificateIssuedTable tabs='issued' data={issuedData} openRevoke={openRevoke} actionPreview={handlePreview}/>
        },
        {
            key: 'revoke',
            label: <h1 className= 'font-semibold' >Revoked</h1>,
            children: <CertificateIssuedTable tabs='revoke' data={revokedData} actionDetails={openRevoke}/>
        }
    ];
    
    return(
        <div className='container'>
            <div className='w-[100%] p-[40px]'>
                {isAlert &&
                    <Alert 
                    openAlert={isAlert}
                    handleCancel={handleCloseAlert}
                    type={typeAlert.current}
                    message={message}
                    />
                }
                <TitleMaster>Certificates</TitleMaster>
                <ActionBarMaster 
                buttonTitle="Search"
                actionButton={actionSearch}
                handleInput={setKeyword}
                />
                <ConfigProvider
                theme={{ 
                    components: {
                        Tabs: {
                            itemSelectedColor: "#DC2626",
                            inkBarColor: "#DC2626",
                        }
                    }
                 }}
                >
                <Spin 
                spinning={isLoading}
                size='large'
                tip="Loading"
                >
                    <Tabs 
                    defaultActiveKey={activeTab} 
                    items={items}
                    onChange={changeActiveTab}
                    />
                </Spin>
                </ConfigProvider>
                {!isLoading && isSuccess && !isError && (
                    <ModalCertificateIssued 
                    open={openModal}
                    handleCancel={handleCancelModal}
                    modalTitle="Revoke Certificate"
                    instruction="Enter your data below"
                    nameForm="revokeForm"
                    instanceForm={formAnt}
                    isDetails={viewDetail}
                    dataForm={formDetails}
                    buttonAction={submitRevoke}
                    />
                    )
                }
            </div>
        </div>
    )
};

export default CertificateIssued;