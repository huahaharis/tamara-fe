import { Form, Input, Select } from 'antd';
import { useState, useEffect, useRef } from 'react';
import ServiceLookUpRepo from '../../../../../repositores/ServiceLookupRepo';
import MasterEventRepo from '../../../../../repositores/adminRepo/MasterEventRepo';
import BoxUpload from '../../../../../assets/icons/box-upload.png'

const { TextArea } = Input;
const { Option } = Select;

const FormMasterEvent = ({ formType = "add", getDataMasterEvent , setFileUpload, defaultFormValue, getStateMount}) => {
    const RefInputFile= useRef(null);
    let titleModal = formType === "add" ? "Add Master Event" : "Edit Master Event"
    let subTitle = formType === "add" ? "Enter your data below!" : "Please enter your data below"
    const [formEvent] = Form.useForm();
    const [mounted, setMounted] = useState(false)
    useEffect(async () => {
        let tempIdsPreReiqusition = []
        if(defaultFormValue?.preReiqusition?.length) {
            setOptionsPq(defaultFormValue.preReiqusition)
            defaultFormValue.preReiqusition.forEach(pr => {
                tempIdsPreReiqusition.push(pr.id)
            })
        }
        formEvent.setFieldValue('name', defaultFormValue.name)
        formEvent.setFieldValue('eventType', defaultFormValue.eventType.id ? defaultFormValue.eventType.id : null)
        formEvent.setFieldValue('image', defaultFormValue.image)
        formEvent.setFieldValue('grade', defaultFormValue.grade)
        formEvent.setFieldValue('gc', defaultFormValue.gc)
        formEvent.setFieldValue('xp', defaultFormValue.xp)
        formEvent.setFieldValue('journey', defaultFormValue.journey?.id ? defaultFormValue.journey.id : null)
        formEvent.setFieldValue('certificate', defaultFormValue.certificate?.id ?  defaultFormValue.certificate.id : null)
        formEvent.setFieldValue('preReiqusition', tempIdsPreReiqusition)
        formEvent.setFieldValue('description', defaultFormValue.description)
        await handleFetchMoreType(1, 20)
        await handleFetchMoreJourney(1, 20)
        await handleFetchMorePq(1,20)
        await handleFetchMoreCertificate(1, 20)
        setMounted(true)
        getStateMount(true)
        return (() => {
            setMounted(true)
        })
    }, [mounted])

    const [pageType, setPageType] = useState(1)
    const [totalPageType, setTotalPageType] = useState(100)
    const [optionsType, setOptionsType] = useState([])
    const [loadingMoreType, setLoadingMoreType] = useState(false)
    const [selectedType, setSelectedType] = useState(null)
    const [totalElementType, setTotalElementType] = useState(-1)

    const handleScrollType = event => {
        event.stopPropagation();


        if (!loadingMoreType) {
            handleFetchMoreType(pageType, 20);
        }
    };
    const handleFetchMoreType = async (page, limit) => {
        if ((pageType-1) <= totalPageType && (optionsType?.length !== totalElementType)) {
            setLoadingMoreType(true)
            try {
                const response = await ServiceLookUpRepo.getServiceLookupEventType(page, limit)
    
                let tempOptions = optionsType
                if (response.data?.data?.content?.length) {
                    await response.data?.data?.content?.forEach(typeEvent => {
                        tempOptions.push(typeEvent)
                    });
                    setOptionsType(tempOptions)
                    setTotalPageType(response.data?.data?.totalPages)
                    setTotalElementType(response.data?.data?.totalElements)
                }
                setPageType(page + 1)
                setLoadingMoreType(false)
            } catch (error) {
                setLoadingMoreType(false)
            }
        }
    };
    const handleChangeType = value => {
        setSelectedType(value)
        getDataMasterEvent(0, formEvent)
    };
    


    const [pageJourney, setPageJourney] = useState(1)
    const [totalPageJourney, setTotalPageJourney] = useState(100)
    const [optionsJourney, setOptionsJourney] = useState([])
    const [loadingMoreJourney, setLoadingMoreJourney] = useState(false)
    const [selectedJourney, setSelectedJourney] = useState(undefined)
    const [totalElementJourney, setTotalElementJourney] = useState(-1)

    const handleScrollJourney = event => {
        event.stopPropagation();

        if (!loadingMoreJourney) {
            handleFetchMoreJourney(pageJourney, 20);
        }
    };
    const handleFetchMoreJourney = async (page, limit) => {
        if ((pageJourney-1) <= totalPageJourney && optionsJourney?.length !== totalElementJourney) {
            setLoadingMoreJourney(true)
            try {
                const response = await ServiceLookUpRepo.getServiceLookupEventJourney(page, limit)
    
                let tempOptions = optionsJourney
                if (response.data?.data?.content?.length) {
                    await response.data?.data?.content?.forEach(typeEvent => {
                        tempOptions.push(typeEvent)
                    });
                    setOptionsJourney(tempOptions)
                    setTotalPageJourney(response.data?.data?.totalPages)
                    setTotalElementJourney(response.data?.data?.totalElements)
                }
                setPageJourney(page + 1)
                setLoadingMoreJourney(false)
            } catch (error) {
                setLoadingMoreJourney(false)
            }
        }
    };
    const handleChangeJourney = value => {
        setSelectedJourney(value)
        getDataMasterEvent(0, formEvent)
    };


    const [pagePq, setPagePq] = useState(1)
    const [totalPagePq, setTotalPagePq] = useState(100)
    const [optionsPq, setOptionsPq] = useState([])
    const [loadingMorePq, setLoadingMorePq] = useState(false)
    const [selectedPq, setSelectedPq] = useState(undefined)
    const [totalElementPq, setTotalElementPq] = useState(-1)

    const handleScrollPq = event => {
        event.stopPropagation();

        if (!loadingMorePq) {
            handleFetchMorePq(pagePq, 20);
        }
    };
    const handleFetchMorePq = async (page, limit) => {
        if ((pagePq-1) <= totalPagePq && optionsPq?.length !== totalElementPq) {
            setLoadingMoreJourney(true)
            try {
                const response = await MasterEventRepo.getListMasterEvent(page, limit)
    
                let tempOptions = optionsPq
                if (response.data?.data?.content?.length) {
                    await response.data?.data?.content?.forEach(typeEvent => {
                        const indexExist = optionsPq.findIndex(e => e.id == typeEvent.id)
                        if(indexExist < 0) {
                            tempOptions.push(typeEvent)
                        }
                    });
                    setOptionsPq(tempOptions)
                    setTotalPagePq(response.data?.data?.totalPages)
                    setTotalElementPq(response.data?.data?.totalElements)
                }
                setPagePq(page + 1)
                setLoadingMorePq(false)
            } catch (error) {
                setLoadingMorePq(false)
            }
        }
    };
    const handleChangePq = value => {
        setSelectedPq(value)
        getDataMasterEvent(0, formEvent)
    };
    const handleChangeValueForm = () => {
        getDataMasterEvent(0, formEvent)
    }

    const [pageCertificate, setPageCertificate] = useState(1)
    const [totalPageCertificate, setTotalPageCertificate] = useState(100)
    const [optionsCertificate, setOptionsCertificate] = useState([])
    const [loadingMoreCertificate, setLoadingMoreCertificate] = useState(false)
    const [selectedCertificate, setSelectedCertificate] = useState(undefined)
    const [totalElementCertificate, setTotalElementCertificate] = useState(-1)

    const handleScrollCertificate = event => {
        event.stopPropagation();

        if (!loadingMoreCertificate) {
            handleFetchMoreCertificate(pageCertificate, 20);
        }
    };
    const handleFetchMoreCertificate = async (page, limit) => {
        if ((pageCertificate-1) <= totalPageCertificate && optionsCertificate.length !== totalElementCertificate) {
            setLoadingMoreCertificate(true)
            try {
                const response = await MasterEventRepo.getCertificate(page, limit)
    
                let tempOptions = optionsCertificate
                if (response.data?.data?.content?.length) {
                    await response.data?.data?.content?.forEach(typeEvent => {
                        tempOptions.push(typeEvent)
                    });
                    setOptionsCertificate(tempOptions)
                    setTotalPageCertificate(response.data?.data?.totalPages)
                    setTotalElementCertificate(response.data?.data?.totalElements)
                }
                setPageCertificate(page + 1)
                setLoadingMoreCertificate(false)
                
            } catch (error) {
                setLoadingMoreCertificate(false)
            }
        }
    };
    const handleChangeCertificate = value => {
        setSelectedCertificate(value)
        getDataMasterEvent(0, formEvent)
    };

    const clickFileUpload = () => {
        RefInputFile.current.click()
    }

    const handleGetFileUpload = (e) => {
        if(e?.target?.files?.length) {
            formEvent.setFieldValue('image', e.target.files[0].name)
            setFileUpload(e.target.files[0])
        } else {
            formEvent.setFieldValue('image', null)
            setFileUpload(undefined)
        }
    }

    if(!mounted) {
        return (<>
            <div className="w-full text-center">
                <p>Please wait</p>
            </div>
        </>)
    }

    return (<>
        <div className="w-full">
            <h3 className='font-semibold text-[20px] '>{titleModal}</h3>
            <p >{subTitle}</p>
            <div className="w-full mt-[20px]">
                <Form labelCol={{ flex: '110px' }} labelAlign="left" form={formEvent} colon={false} wrapperCol={{ flex: 1 }}>
                    <Form.Item label={<label>Event Name <span style={{color: 'red'}}>*</span></label>} name="name" initialValue={defaultFormValue.name} >
                        <Input onChange={handleChangeValueForm} placeholder="Enter event name" />
                    </Form.Item>
                    <Form.Item label={<label>Event Type <span style={{color: 'red'}}>*</span></label>} name="eventType" >
                        <Select
                            style={{ width: "100%" }}
                            onChange={handleChangeType}
                            placeholder="Select event type"
                            dropdownRender={menu => <div onWheel={handleScrollType}>{menu}</div>}
                            loading={loadingMoreType}
                            filterOption={false}
                            defaultActiveFirstOption={false}
                            className={selectedJourney === null ? 'placeholder-select' : ''}
                        >
                            {optionsType.map(i => (
                                <Option key={i.id} value={i.id}>
                                    {i.name}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item label="Image" name="image" >
                        <Input onClick={clickFileUpload} readOnly placeholder="Upload event image" 
                        suffix={<img src={BoxUpload} />} />
                    </Form.Item>
                    <input onChange={handleGetFileUpload} type='file' ref={RefInputFile} style={{display: 'none'}} accept="image/png, image/jpeg" />
                    <div className='flex'>
                        <div className='w-[80%]'>
                            <Form.Item label={<label>Passing Grade <span style={{color: 'red'}}>*</span></label>}  name="grade">
                                <Input onChange={handleChangeValueForm}  placeholder="input passing grade" type='number' />
                            </Form.Item>
                        </div>
                        <div className='ml-[20px] pt-[5px]'>%</div>
                    </div>
                    <div className='flex'>
                        <div className='w-[80%]'>
                            <Form.Item label={<label>Coin <span style={{color: 'red'}}>*</span></label>}  name="gc">
                                <Input onChange={handleChangeValueForm}  placeholder="Input coins" type='number' />
                            </Form.Item>
                        </div>
                        <div className='ml-[20px] pt-[5px]'>Coins</div>
                    </div>
                    <div className='flex'>
                        <div className='w-[80%]'>
                            <Form.Item label={<label>XP <span style={{color: 'red'}}>*</span></label>}  name="xp">
                                <Input onChange={handleChangeValueForm}  placeholder="Input xp points" type='number' />
                            </Form.Item>
                        </div>
                        <div className='ml-[20px] pt-[5px]'>Points</div>
                    </div>
                    <Form.Item label={<label>journey <span style={{color: 'red'}}>*</span></label>} name="journey">
                        <Select
                            style={{ width: "100%" }}
                            onChange={handleChangeJourney}
                            placeholder="Select event journey"
                            dropdownRender={menu => <div onWheel={handleScrollJourney}>{menu}</div>}
                            loading={loadingMoreJourney}
                            filterOption={false}
                            defaultActiveFirstOption={false}
                            className={!selectedJourney ? 'placeholder-select' : ''}
                        >
                            {optionsJourney.map(i => (
                                <Option key={i.id} value={i.id}>
                                    {i.name}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item label="Pre-requisition"  name="preReiqusition">
                        <Select
                            mode="multiple"
                            style={{ width: "100%" }}
                            onChange={handleChangePq}
                            placeholder="Select Pre-requisition"
                            dropdownRender={menu => <div onWheel={handleScrollPq}>{menu}</div>}
                            loading={loadingMorePq}
                            filterOption={false}
                            defaultActiveFirstOption={false}
                            className={selectedPq === null ? 'placeholder-select' : ''}
                        >
                            {optionsPq.map(i => (
                                <Option key={i.id} value={i.id}>
                                    {i.name}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item label="Certificate" name="certificate">
                        <Select
                            style={{ width: "100%" }}
                            onChange={handleChangeCertificate}
                            placeholder="Select Certificate"
                            dropdownRender={menu => <div onWheel={handleScrollCertificate}>{menu}</div>}
                            loading={loadingMoreCertificate}
                            filterOption={false}
                            defaultActiveFirstOption={false}
                            className={selectedCertificate === null ? 'placeholder-select' : ''}
                        >
                            {optionsCertificate.map(i => (
                                <Option key={i.id} value={i.id}>
                                    {i.title}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item label="Description" name="description">
                        <TextArea onChange={handleChangeValueForm}  placeholder="Input event description" maxLength={500} />
                    </Form.Item>
                </Form>
            </div>
        </div>

    </>)
}

export default FormMasterEvent