import { Form, Select, Button, Modal, Space, Tag } from 'antd';
import { useState, useEffect } from 'react';
import { CloseCircleOutlined } from '@ant-design/icons';

import MasterUserManagementRepo from '../../../../../repositores/adminRepo/UserManagement';
const { Option } = Select;

const FormParticipant = ({ formType = 'add', getStateMount, getDataParticipant, defaultFormValue }) => {
    let titleModal = formType === "add" ? "Add Event" : ""
    let subTitle = formType === "add" ? "Enter your data below!" : ""
    const [formEvent] = Form.useForm();
    const [openFormParticipant, setOpenFormParticipant] = useState(false)
    const [isCommitee, setIsCommittee] = useState(false)
    const [listComitte, setListComitte] = useState([])
    const [listParticipant, setListParticipant] = useState([])
    const handleFormAddParticipant = async (isCommitte, isOpen) => {
        if (isOpen) {
            await handleFetchMoreUser(1, 20)
        }
        setIsCommittee(isCommitte)
        setOpenFormParticipant(isOpen)
    }

    const [pageUser, setPageUser] = useState(1)
    const [totalPageUser, setTotalPageUser] = useState(100)
    const [optionsUser, setOptionsUser] = useState([])
    const [loadingMoreUser, setLoadingMoreUser] = useState(false)
    const [selectedUser, setSelectedUser] = useState(null)
    const [totalElementUser, setTotalElementUser] = useState(-1)
    const [counterDiv, setCounterDiv] = useState(0)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        if(!mounted) {
            if(defaultFormValue.comittee.length) {
                setListComitte(defaultFormValue.comittee)
            }
            if(defaultFormValue.participant.length) {
                setListParticipant(defaultFormValue.participant)
            }
        }
        return (() => {
            setMounted(true)
        })
    }, [mounted])

    const handleScrollUser = event => {
        event.stopPropagation();


        if (!loadingMoreUser) {
            handleFetchMoreUser(pageUser, 20);
        }
    };
    const handleFetchMoreUser = async (page, limit) => {
        if ((pageUser - 1) <= totalPageUser && (optionsUser?.length !== totalElementUser)) {
            setLoadingMoreUser(true)
            const response = await MasterUserManagementRepo.getUserManagement((page-1), limit)
            let tempOptions = optionsUser
            if (response.data?.data?.content?.length) {
                await response.data?.data?.content?.forEach(typeEvent => {
                    tempOptions.push(typeEvent)
                });
                setOptionsUser(tempOptions)
                setTotalPageUser(response.data?.data?.totalPages)
                setTotalElementUser(response.data?.data?.totalElements)
            }
            setPageUser(page + 1)
            setLoadingMoreUser(false)
        }
    };
    const handleChangeUser = value => {
        setSelectedUser(value)
    };

    const doSave = () => {
        let tempUser = isCommitee ? listComitte : listParticipant
        selectedUser.forEach((user) => {
            const indexUser = optionsUser.findIndex(opt => opt.id == user)
            if(indexUser > -1) {
                tempUser.push(optionsUser[indexUser])
            }
        })
        if(isCommitee) {
            setListComitte(tempUser)
        } else {
            setListParticipant(tempUser)
        }
        getDataParticipant(1, {participant: listParticipant, comittee: listComitte})
        setOpenFormParticipant(false)
    }

    const removeParticipant = (index, type) => {
        switch (type) {
            case "committee":
                let tempCommitte = [...listComitte]
                tempCommitte.splice(index, 1)
                setListComitte(tempCommitte)
                setCounterDiv((counterDiv + 1))
                break;
        
            default:
                let tempParticipant = [...listParticipant]
                tempParticipant.splice(index, 1)
                setListParticipant(tempParticipant)
                setCounterDiv((counterDiv + 1))
                break;
        }
    }



    if (openFormParticipant) {
        return <>
            <div className="w-full mt-[20px] mb-[100px] text-left" >
                {
                    formType == 'add' && 
                    (
                        <>
                            <h3 className='font-semibold text-[20px] '>{titleModal}</h3>
                            <p >{subTitle}</p>
                        </>
                    )
                }
                <p className='font-semibold text-[16px]'>{isCommitee ? 'Committee' : 'Participant'}</p>
                <div>
                    <Form.Item >
                        <Select
                            mode="multiple"
                            style={{ width: "100%" }}
                            onChange={handleChangeUser}
                            placeholder="Select Pre-requisition"
                            dropdownRender={menu => <div onWheel={handleScrollUser}>{menu}</div>}
                            loading={loadingMoreUser}
                            filterOption={false}
                            defaultActiveFirstOption={false}
                            className={selectedUser === null ? 'placeholder-select' : ''}
                        >
                            {optionsUser.map(i => (
                                <Option key={i.id} value={i.id}>
                                    {i.fullname}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                </div>
                <div className='flex justify-between '>
                    <Button type='link' danger onClick={() => handleFormAddParticipant(false, false)}>Cancel</Button>
                    <Button danger onClick={() => doSave()}>Save</Button>
                </div>
            </div>
        </>
    }
    return <>
        <div className="w-full text-left" >
            <h3 className='font-semibold text-[20px] '>{titleModal}</h3>
            <p >{subTitle}</p>
            <div className="flex justify-between mt-[20px]">
                <p className='font-semibold text-[16px]'>Committees</p>
                <Button type='link' danger onClick={() => handleFormAddParticipant(true, true)}>Add Committee</Button>
            </div>
            <Space size={[0, 8]} wrap >
                {
                    listComitte.length ? 
                    listComitte.map((comittee, index) => {
                        return (
                            <Tag key={"tagid-"+index+"-"+counterDiv}>
                                <div className='flex'>
                                    <p className='pt-[6px]'>
                                        {comittee.fullname}
                                    </p>
                                    <Button type='link' style={{padding: '0', color: 'black', marginLeft: '10px', paddingBottom: ''}} onClick={() => removeParticipant(index, 'committee')}>
                                        <CloseCircleOutlined />
                                    </Button>
                                </div>
                            </Tag>
                        )
                    }) : <></>
                }
            </Space>
            <div className="flex mt-[20px] justify-between ">
                <p className='font-semibold text-[16px]'>Participants</p>
                <Button type='link' danger onClick={() => handleFormAddParticipant(false, true)}>Add Participant</Button>
            </div>
            <Space size={[0, 8]} wrap className='mb-[50px]'>
                {
                    listParticipant.length ? 
                    listParticipant.map((participant, index) => {
                        return (
                            <Tag key={"tagid-"+index+"-"+counterDiv}>
                                <div className='flex'>
                                    <p className='pt-[6px]'>
                                        {participant.fullname}
                                    </p>
                                    <Button type='link' style={{padding: '0', color: 'black', marginLeft: '10px', paddingBottom: ''}} onClick={() => removeParticipant(index, 'participant')}>
                                        <CloseCircleOutlined />
                                    </Button>
                                </div>
                            </Tag>
                        )
                    }) : <></>
                }
            </Space>

        </div>
    </>
}

export default FormParticipant