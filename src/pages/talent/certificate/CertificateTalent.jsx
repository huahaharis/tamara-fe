import React, { useEffect, useState } from 'react';
import ActionBarCertificate from './components/ActionBar';
import ContentCertificate from './components/Content';
import { useSelector, useDispatch } from 'react-redux';
import {
    getAllTalentCertificateIssued,
    getAllTalentCertificateRevoked,
    changeState,
    resetPageProperty,
    getServiceLookup,
} from '../../../features/certificateTalentSlice';
import LayoutCertificate from './CertificateLayout';


const CertificateTalent = () => {

    const { 
        certificatesIssued,
        certificatesRevoked,
        currentPage,
        lastPage,
        formSearch,
        types,
        activeTab
    } = useSelector (state => state.certificateTalent);

    const dispatch = useDispatch();

    const [ selectedType, setSelectedType ] = useState("all");

    useEffect(() => {
        setSelectedType("all");
        getAllCertificate(currentPage);
        dispatch(getServiceLookup());
    }, [activeTab])

    useEffect(() => {
        getAllCertificate();
    }, [selectedType, currentPage])

    const handleNavPagination = (action) => {
        let nextCurrentPage = currentPage;
        if (action === "increment") nextCurrentPage = currentPage + 1;
        else if (action === "decrement") nextCurrentPage = currentPage - 1;
        dispatch(changeState({stateProp: 'currentPage', valueProp: nextCurrentPage}));
    }

    const changeValueState = (nameState, value) => {
        dispatch(changeState({stateProp: nameState, valueProp: value}));
    }

    const actionSearch = (event) => {
        if (event.key === "Enter") {
            resetPageProperty();
            getAllCertificate();
        } 
    }

    const clickFilterType = (input) => {
        setSelectedType(input);
        dispatch(changeState({stateProp: "currentPage", valueProp: 0}));
        if (input === "all") getAllCertificate(currentPage);
    }

    const getAllCertificate = () => {
        let params = {current_page: currentPage};
        if (formSearch !== "") params.keyword = formSearch;
        if (selectedType !== "all") params.type = selectedType; 
        if (activeTab === "certificate") {
            dispatch(getAllTalentCertificateIssued(params));
        }
        else if (activeTab === "revoked") {
            dispatch(getAllTalentCertificateRevoked(params));
        }
    }

    return (
        <LayoutCertificate>
                <ActionBarCertificate 
                handleInput={changeValueState}
                actionSearch={actionSearch}
                />
                <ContentCertificate 
                issuedData={certificatesIssued}
                revokedData={certificatesRevoked}
                onShowPage={currentPage}
                endOfPage={lastPage}
                actionNext={handleNavPagination}
                actionPrev={handleNavPagination}
                certificateTypes={types}
                handleClickFilter={clickFilterType}
                filterActive={selectedType}
                />
        </LayoutCertificate>
        
    )
}

export default CertificateTalent;