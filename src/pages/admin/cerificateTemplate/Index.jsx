import React, { useEffect, useState, useRef } from 'react';
import CertificateTable from './components/Table';
import TitleMasterAdmin from '../componets_global/TitleMaster';
import ActionBarMaster from '../componets_global/ActionBarMaster';
import ModalCertificate from './components/Modal';
import Alert from '../componets_global/Alert';
import { useSelector, useDispatch } from 'react-redux';
import { Form } from 'antd';
import { 
    resetStateForm,
    changeStatusOverview, 
    getAllCertificate,
    addCertificateTemplate,
    editCertificateTemplate,
    deleteCertificateTemplate,
    getCertificateById,
    getServiceLookup,
    previewCertificateTemplate,
    resetStatusFeedback,
} from '../../../features/cerificateTemplateSlice';

const CertificateTemplate = () => {
    const [form] = Form.useForm();
    const dispatch = useDispatch();
    let typeAlert = useRef();
    const [ openModalAdd, setOpenModalAdd ] = useState(false);
    const [ openModalEdit, setOpenModalEdit ] = useState(false);

    const { 
        valueForm,
        isOverview,
        isLoading,
        isSuccess,
        isError,
        isAlert,
        certificates,
        templates,
        types,
        message
    } = useSelector(state => state.certificateTemplate)

        
    const showAddModal = async() => {
        await dispatch(resetStateForm());
        await setOpenModalAdd(true);
    };
    const handleCancelModalAdd = () => {
        setOpenModalAdd(false);
    };
    const showEditModal = async(id) => {
        await dispatch(getCertificateById(id));
        await setOpenModalEdit(true);
    };
    const handleCancelModalEdit = async() => {
        await form.resetFields();
        await setOpenModalEdit(false);
    };
    const handleCloseAlert = () => {
        dispatch(resetStatusFeedback());
    }
    const handleNextButton = () => {
        dispatch(changeStatusOverview());
    };
    const handleSubmitAdd = async() => {
        await dispatch(addCertificateTemplate(valueForm));
        await dispatch(resetStateForm());
        await form.resetFields();
        await handleCancelModalAdd();
        await dispatch(getAllCertificate());
    };   
    const handlePreviousButton = () => {
        dispatch(changeStatusOverview());
    };
    const handleDeleteItem = async(id) => {
        await dispatch(deleteCertificateTemplate(id));
        await dispatch(getAllCertificate());
    };
    const handleSubmitEdit = async() => {
        await dispatch(editCertificateTemplate(valueForm));
        await dispatch(resetStateForm());
        await form.resetFields();
        await handleCancelModalEdit();
        await dispatch(getAllCertificate());
    };
    const actionPreview = (id) =>{
        dispatch(previewCertificateTemplate(id));
    };

    useEffect(()=> {
        dispatch(getAllCertificate());
        dispatch(getServiceLookup("TEMPLATE_CERTIFICATE"));
        dispatch(getServiceLookup("TYPE_CERTIFICATE"));
    }, [])

    useEffect(() => {
        if (isAlert ) {
            if (isError) typeAlert.current = "error"
            else if (isSuccess) typeAlert.current ="success"
        }
    },[isAlert])

    return (
        <>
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
                    <TitleMasterAdmin>Certificates Template</TitleMasterAdmin>
                    <ActionBarMaster 
                    buttonTitle="Add Certificate" 
                    actionButton={showAddModal}
                    />
                    <CertificateTable 
                    data={certificates}
                    actionEdit={showEditModal}
                    actionDelete={handleDeleteItem}
                    actionPreview={actionPreview}
                    />
                    {!isLoading&& (
                        <ModalCertificate
                        nameForm="addCertificate" 
                        open={openModalAdd} 
                        instanceForm={form}
                        handleCancel={handleCancelModalAdd} 
                        modalTitle={ !isOverview ? "Add Certificate" : "Add Certificate - Overview"}
                        instruction={ !isOverview ? "Enter your data below!" : "Please check your data below!"}
                        buttonActionTitle={ !isOverview ? "Next" : "Submit"}
                        buttonAction={ !isOverview ? handleNextButton : handleSubmitAdd}
                        buttonPrevious={handlePreviousButton}
                        templateList={templates}
                        typeList={types}
                        />
                    )}
                    {!isLoading&& (
                        <ModalCertificate 
                        nameForm="editCertificate" 
                        open={openModalEdit} 
                        instanceForm={form}
                        handleCancel={handleCancelModalEdit} 
                        modalTitle={"Edit Certificate"}
                        instruction="Edit your data below!"
                        buttonActionTitle="Submit"
                        buttonAction={handleSubmitEdit}
                        valueEdit={valueForm}
                        templateList={templates}
                        typeList={types}
                        />
                    )}
                </div>
            </div>
        </>
    );
};

export default CertificateTemplate;