import TableDataEvent from "./components/TableDataEvent";
import { Input, Button, Pagination, Modal, Select } from "antd";
import { SearchOutlined } from '@ant-design/icons';
import { useState, useEffect } from "react";
import MasterEventRepo from "../../../../repositores/adminRepo/MasterEventRepo";
import FormDataMasterEvent from "./components/FormEvent";
import FormParticipant from "./components/FormParticipant";
import { isNullOrEmpty } from "../../../../utils/utils";
import AlertUtility from "../../../../components/Alert/Alert";
import "./MasterEvent.css";
import dayjs from 'dayjs';
import { EVENT_STATUS } from "../../../../utils/constant";
import FormFinishEvent from "./components/FormFinish";

const { Option } = Select;
const defaultForm = {
    event: {
        name: null,
        startDate: null,
        endDate: null,
        masterEvent: {
            id: ""
        }
    },
    participants: []
}

const MasterEvent = () => {
    const [loading, setLoading] = useState(true);
    const [dataTable, setDataTable] = useState(null)

    const [page, setPage] = useState(1)
    const [litmit, setLimit] = useState(5)
    const [totalItem, setTotalItem] = useState(0)
    const [search, setSearch] = useState(undefined)

    const [stepForm, setStepForm] = useState(0)
    const [formType, setFormType] = useState("add")
    const [showModalForm, setShowModalForm] = useState(false)
    const [timeoutFetchData, setTimeoutFetchData] = useState(null)

    const [formMounted, setFormMounted] = useState(false)
    const [formDataEvent, setFormDataEvent] = useState({ ...defaultForm })
    const [counterForm, setCounterForm] = useState(1)
    const [disabledStepOne, setDisabledStepOne] = useState(true)
    const [listParticipant, setParticipant] = useState({
        participant: [],
        comittee: []
    })

    const [showSelectEvent, setShowSelectEvent] = useState(false)
    const [listOngoingEvent, setListOngoingEvent] = useState([])
    const [selectedOnGoingEvent, setSelectedOnGoingEvent] = useState(null)
    const [selectedEvent, setSelectedEvent] = useState(null)

    const [showSelectEventToDelete, setShowSelectEventToDelete] = useState(false)
    const [showSelectEventToFinish, setShowSelectEventToFinish] = useState(false)
    const [payloadEventFinish, setPayloadEventFinish] = useState(null)
    const [counterFormFinsh, setCounterFormFinsh] = useState(0)

    const [isDetailEvent, setIsDetailEvent] = useState(false)
    const [listCertificate, setListCertificate] = useState([])

    useEffect(() => {
        async function fetchData() {
            setLimit(5)
            setLoading(true)
            const response = await MasterEventRepo.getListEvent(page, litmit, search)
            let tempData = []
            if (response?.data?.data?.content) {
                await response?.data?.data?.content?.forEach(content => {
                    tempData.push({ ...content.masterEvent, events: [] })
                });
                if (tempData.length) {
                    await response?.data?.data?.content?.forEach(content => {
                        const masterEventId = content.masterEvent.id
                        delete content.masterEvent
                        tempData.map(event => {
                            if (masterEventId == event.id) {
                                event.events.push(content)
                            }
                        })
                    });
                }
            }
            setDataTable(tempData)
            setTotalItem(response.data.data.totalElements)
            setLoading(false)
        }
        fetchData()

        return () => { setLoading(false) };

    }, [page])

    const onChangePage = (page) => {
        setPage(page)
    }

    const addEvent = () => {
        setShowModalForm(true)
        setStepForm(0)
        let tempCounter = counterForm + 1
        setCounterForm(tempCounter)
        setFormType("add")
    }

    const refreshForm = () => {
        setFormDataEvent({
            event: {
                name: null,
                startDate: null,
                endDate: null,
                masterEvent: {
                    id: ""
                }
            },
            participants: []
        })
        setStepForm(0)
        let tempCounter = counterForm + 1
        setCounterForm(tempCounter)
        setShowModalForm(false)
        setFormMounted(false)
    }

    const getDataEvent = (step, data) => {
        let tempForm = { ...formDataEvent }
        switch (step) {
            case 1:
                setParticipant({ participant: data.participant, comittee: data.comittee })
                let tempParticipant = []
                if (data.participant.length) {
                    data.participant.forEach(participant => {
                        tempParticipant.push({ user: { id: participant.id }, isCommittee: false })
                    })
                }
                if (data.comittee.length) {
                    data.comittee.forEach(comittee => {
                        tempParticipant.push({ user: { id: comittee.id }, isCommittee: true })
                    })
                }
                tempForm.participants = tempParticipant
                break;

            default:
                tempForm.event.name = data.getFieldValue("name")
                tempForm.event.startDate = data.getFieldValue("startDate")
                tempForm.event.endDate = data.getFieldValue("endDate")
                tempForm.event.startTime = data.getFieldValue("startTime")?.format('HH:mm')
                tempForm.event.endTime = data.getFieldValue("endTime")?.format('HH:mm')
                tempForm.event.masterEvent = { id: data.getFieldValue("eventId") }

                if (isNullOrEmpty(data.getFieldValue("name")) || isNullOrEmpty(data.getFieldValue("startDate")) ||
                    isNullOrEmpty(data.getFieldValue("endDate")) || isNullOrEmpty(data.getFieldValue("startTime")) ||
                    isNullOrEmpty(data.getFieldValue("endTime") || isNullOrEmpty(data.getFieldValue("eventId")))
                ) {
                    setDisabledStepOne(true)
                } else {
                    setDisabledStepOne(false)
                }
                break;
        }
        setFormDataEvent(tempForm)
    }

    const handleBackStep = () => {
        let tempStep = stepForm
        setStepForm(tempStep - 1)
    }

    const handleNextStep = () => {
        let tempStep = stepForm
        setStepForm(tempStep + 1)
    }

    const selectEdit = (data) => {
        let dataEvents = [...data.events]
        setFormType('edit')
        setListOngoingEvent([])
        if (dataEvents.length) {
            setListOngoingEvent(dataEvents.filter(event => event.status === EVENT_STATUS.onGoing))
        }
        setSelectedEvent(data)
        OpenFormChooseOnGoingEvent(true)

    }

    const selectDelete = (data) => {
        let dataEvents = [...data.events]
        setListOngoingEvent([])
        if (dataEvents.length) {
            setListOngoingEvent(dataEvents.filter(event => event.status === EVENT_STATUS.onGoing))
        }
        setSelectedEvent(data)
        setShowSelectEventToDelete(true)
    }

    const doSubmit = async () => {
        const tempPayload = { ...formDataEvent }
        tempPayload.event.startDate = dayjs(formDataEvent.event.startDate).format('DD/MM/YYYY')
        tempPayload.event.endDate = dayjs(formDataEvent.event.endDate).format('DD/MM/YYYY')
        setLoading(true)
        let responseApi = null
        if (formType == 'add') {
            responseApi = await MasterEventRepo.addEvent(tempPayload)
        } else {
            responseApi = await MasterEventRepo.editEvent(tempPayload)
            OpenFormChooseOnGoingEvent(false)
            setFormType("add")
        }
        if(responseApi?.data?.data?.status === 200 || responseApi?.data?.status === 200) {
            AlertUtility.SuccessAlert({title: responseApi?.data?.data?.message})
        } else {
            AlertUtility.ErrorAlert({title: responseApi?.data?.data?.message || responseApi?.data?.message})
        }
        
        setShowModalForm(false)
        setFormMounted(false)
        setFormDataEvent({
            event: {
                name: null,
                startDate: null,
                endDate: null,
                masterEvent: {
                    id: ""
                }
            },
            participants: []
        })
        refreshForm()
        const response = await MasterEventRepo.getListEvent(page, litmit, search)
        let tempData = []
        if (response?.data?.data?.content) {
            await response?.data?.data?.content?.forEach(content => {
                tempData.push({ ...content.masterEvent, events: [] })
            });
            if (tempData.length) {
                await response?.data?.data?.content?.forEach(content => {
                    const masterEventId = content.masterEvent.id
                    delete content.masterEvent
                    tempData.map(event => {
                        if (masterEventId == event.id) {
                            event.events.push(content)
                        }
                    })
                });
            }
        }
        setDataTable(tempData)
        setTotalItem(response.data.data.totalElements)
        setLoading(false)
    }

    const onChangeSearch = (el) => {
        setLoading(true)
        clearTimeout(timeoutFetchData)
        setTimeoutFetchData(setTimeout(() => {
            setSearch(el.target.value)
            setPage(1)
        }, 2000))
    }

    const OpenFormChooseOnGoingEvent = (isOpen) => {
        if (!isOpen) {
            setSelectedEvent(null)
            setSelectedOnGoingEvent(null)
        }
        setShowSelectEvent(isOpen)
    }

    const handleChangeEvent = (value) => {
        const indexEvent = listOngoingEvent.findIndex(event => event.id === value)
        const dataEvent = listOngoingEvent[indexEvent]
        let commitee = []
        let participants = []
        dataEvent.participants.forEach(participant => {
            if (participant.type == EVENT_STATUS.participant) {
                participants.push({ id: participant.user.id, fullname: participant.user.fullname })
            } else {
                commitee.push({ id: participant.user.id, fullname: participant.user.fullname })
            }
        })
        setParticipant({ participant: participants, comittee: commitee })
        let splitStartDateArr = dataEvent.startDate.split("/")
        let startDate = splitStartDateArr[2] + "-" + splitStartDateArr[1] + "-" + splitStartDateArr[0]

        let splitEndDateArr = dataEvent.endDate.split("/")
        let endDate = splitEndDateArr[2] + "-" + splitEndDateArr[1] + "-" + splitEndDateArr[0]
        setFormDataEvent({
            event: {
                id: dataEvent.id,
                name: dataEvent.name,
                startDate: dayjs(startDate).format("YYYY-MM-DD"),
                endDate: dayjs(endDate).format("YYYY-MM-DD"),
                startTime: undefined,
                endTime: undefined,
                masterEvent: {
                    id: selectedEvent.id
                }
            },
            participants: []
        })
        setSelectedOnGoingEvent(dataEvent)
    }

    const doDelete = async () => {
        setLoading(true)
        const responseDelete = await MasterEventRepo.deleteEvent(selectedOnGoingEvent.id)
        if (responseDelete?.data?.status === 200) {
            AlertUtility.SuccessAlert({ title: responseDelete?.data?.data?.message })
        } else {
            AlertUtility.ErrorAlert({ title: responseDelete?.data?.data?.message || responseDelete?.data?.message })
        }
        cancelDelete()
        const response = await MasterEventRepo.getListEvent(page, litmit, search)
        let tempData = []
        if (response?.data?.data?.content) {
            await response?.data?.data?.content?.forEach(content => {
                tempData.push({ ...content.masterEvent, events: [] })
            });
            if (tempData.length) {
                await response?.data?.data?.content?.forEach(content => {
                    const masterEventId = content.masterEvent.id
                    delete content.masterEvent
                    tempData.map(event => {
                        if (masterEventId == event.id) {
                            event.events.push(content)
                        }
                    })
                });
            }
        }
        setDataTable(tempData)
        setTotalItem(response.data.data.totalElements)
        setLoading(false)
    }

    const cancelDelete = () => {
        setSelectedOnGoingEvent(null)
        setSelectedEvent(null)
        setListOngoingEvent([])
        setShowSelectEventToDelete(false)
    }

    const selectToFinish = (data) => {
        setIsDetailEvent(false)
        if (data?.length) {
            const dataEvent = {...data[0]}
            let splitStartDateArr = dataEvent.startDate.split("/")
            let startDate = splitStartDateArr[2] + "-" + splitStartDateArr[1] + "-" + splitStartDateArr[0]
            let tempCounter = counterFormFinsh
            setCounterFormFinsh(tempCounter+ 1)
            let splitEndDateArr = dataEvent.endDate.split("/")
            let endDate = splitEndDateArr[2] + "-" + splitEndDateArr[1] + "-" + splitEndDateArr[0]
            dataEvent.startDate = startDate
            dataEvent.endDate = endDate
            setSelectedEvent(dataEvent)
            setShowSelectEventToFinish(true)

        }
    }
    const cancelFinish = () => {
        setSelectedEvent(null)
        setShowSelectEventToFinish(false)
    }
    const doFinish = async () => {
        setLoading(true)
        const responseFinish = await MasterEventRepo.finishEvent(payloadEventFinish, selectedEvent.id)
        if (responseFinish?.data?.status === 200) {
            AlertUtility.SuccessAlert({ title: responseFinish?.data?.data?.message })
            
            setSelectedEvent(null)
            setShowSelectEventToFinish(false)
        } else {
            AlertUtility.ErrorAlert({ title: responseFinish?.data?.data?.message || responseFinish?.data?.message })
        }
        const response = await MasterEventRepo.getListEvent(page, litmit, search)
        let tempData = []
        if (response?.data?.data?.content) {
            await response?.data?.data?.content?.forEach(content => {
                tempData.push({ ...content.masterEvent, events: [] })
            });
            if (tempData.length) {
                await response?.data?.data?.content?.forEach(content => {
                    const masterEventId = content.masterEvent.id
                    delete content.masterEvent
                    tempData.map(event => {
                        if (masterEventId == event.id) {
                            event.events.push(content)
                        }
                    })
                });
            }
        }
        setDataTable(tempData)
        setTotalItem(response.data.data.totalElements)
        setLoading(false)
    }
    const getDataFinishEvent = (data) => {
        setPayloadEventFinish(data)
    }

    const selectToDetail = (data) => {
        setIsDetailEvent(true)
        if (data?.length) {
            const dataEvent = {...data[0]}
            let splitStartDateArr = dataEvent.startDate.split("/")
            let startDate = splitStartDateArr[2] + "-" + splitStartDateArr[1] + "-" + splitStartDateArr[0]
            let tempCounter = counterFormFinsh
            setCounterFormFinsh(tempCounter+ 1)
            let splitEndDateArr = dataEvent.endDate.split("/")
            let endDate = splitEndDateArr[2] + "-" + splitEndDateArr[1] + "-" + splitEndDateArr[0]
            dataEvent.startDate = startDate
            dataEvent.endDate = endDate
            setSelectedEvent(dataEvent)
            setListCertificate(dataEvent.listSertificateAttances)
            setShowSelectEventToFinish(true)
        }
    }

    return <>
        <div className="container" id="formDataEvent">
            <div className="w-[100%] px-[50px] py-[20px]">
                <h4 className="text-[32px] font-bold">Event</h4>
            </div>
            <div className="mt-[20px] px-[50px]">
                <div className="flex justify-end">
                    <div className="mr-[20px]">
                        <Input
                            placeholder="Search"
                            onChange={onChangeSearch}
                            suffix={
                                <SearchOutlined style={{ color: 'rgba(0,0,0,.45)' }} />
                            }
                        />
                    </div>
                    <div>
                        <Button onClick={addEvent} type="primary" danger className='mr-1 bg-[#DD0000]' style={{ backgroundColor: '#DD0000' }} >
                            Add Event
                        </Button>
                    </div>
                </div>
                <TableDataEvent isLoading={loading} dataTable={dataTable} selectEdit={(data) => selectEdit(data)} selectDelete={(data) => selectDelete(data)} selectToFinish={(data) => selectToFinish(data)} selectToDetail={(data) => selectToDetail(data)} />
                <div className="w-full flex justify-end my-5 pt-5 pb-10">
                    <Pagination current={page} onChange={onChangePage} pageSize={litmit} total={totalItem} />
                </div>
            </div>
            <Modal onCancel={refreshForm} open={showModalForm} footer={
                <>
                    <div className={stepForm > 0 ? "flex justify-between" : ""}>
                        {
                            stepForm > 0 ?
                                formMounted &&
                                (<Button key="back" danger onClick={handleBackStep}>
                                    Previous
                                </Button>) : <></>
                        }

                        {
                            stepForm < 1 ?
                                formMounted &&
                                (<Button type="primary" onClick={handleNextStep} style={{ backgroundColor: '#DD0000', color: 'white' }} disabled={disabledStepOne}>
                                    Next
                                </Button>) :
                                formMounted && (
                                    <Button type="primary" style={{ backgroundColor: '#DD0000', color: 'white' }} disabled={formDataEvent.participants.length == 0} onClick={() => doSubmit()}>
                                        Submit
                                    </Button>)
                        }

                    </div>
                </>
            }>
                {
                    stepForm === 0 || stepForm === 2 ? <FormDataMasterEvent key={'step1' + counterForm} getDataMasterEvent={(step, data) => getDataEvent(step, data)} formType={formType} getStateMount={(val) => setFormMounted(val)} defaultFormValue={formDataEvent} /> : <></>
                }
                {
                    stepForm === 1 || stepForm === 2 ? <FormParticipant key={'step2' + counterForm} getDataParticipant={(step, data) => getDataEvent(step, data)} formType={formType} getStateMount={(val) => setFormMounted(val)} defaultFormValue={listParticipant} /> : <></>
                }

            </Modal>

            <Modal onCancel={() => OpenFormChooseOnGoingEvent(false)} open={showSelectEvent} footer={
                <>
                    {
                        isNullOrEmpty(selectedOnGoingEvent) && (
                            <div className="w-full mt-[30px] mb-[30px] text-left">
                                <Select
                                    key="updateSelection"
                                    style={{ width: "100%" }}
                                    onChange={handleChangeEvent}
                                    placeholder="Choose Event"
                                >
                                    {listOngoingEvent.map(i => (
                                        <Option key={"updateSelection" + i.id} value={i.id}>
                                            {i.name}
                                        </Option>
                                    ))}
                                </Select>
                            </div>
                        )
                    }
                    {
                        selectedOnGoingEvent && (
                            <>
                                <FormDataMasterEvent key={'step11' + counterForm} getDataMasterEvent={(step, data) => getDataEvent(step, data)} formType={formType} getStateMount={(val) => setFormMounted(val)} defaultFormValue={formDataEvent} />
                                <FormParticipant key={'step21' + counterForm} getDataParticipant={(step, data) => getDataEvent(step, data)} formType={formType} getStateMount={(val) => setFormMounted(val)} defaultFormValue={listParticipant} />
                            </>

                        )
                    }
                    <div className="flex justify-between">
                        <Button key="back" danger onClick={() => OpenFormChooseOnGoingEvent(false)}>
                            Cancel
                        </Button>
                        {
                            selectedOnGoingEvent && (
                                <Button type="primary" style={{ backgroundColor: '#DD0000', color: 'white' }} onClick={() => doSubmit()}>
                                    Submit
                                </Button>
                            )
                        }

                    </div>
                </>
            }>

            </Modal>

            <Modal onCancel={() => cancelDelete()} open={showSelectEventToDelete} footer={
                <>

                    <div className="flex justify-between mt-[20px]">
                        <Button key="back" danger onClick={() => cancelDelete()}>
                            Cancel
                        </Button>
                        {
                            selectedOnGoingEvent && (
                                <Button type="primary" style={{ backgroundColor: '#DD0000', color: 'white' }} onClick={() => doDelete()}>
                                    Delete
                                </Button>
                            )
                        }

                    </div>
                </>
            }>

                {
                    isNullOrEmpty(selectedOnGoingEvent) && (
                        <div className="w-full mt-[30px] mb-[30px] text-left">
                            <Select
                                key="deleteSelection"
                                style={{ width: "100%" }}
                                onChange={handleChangeEvent}
                                placeholder="Choose Event"
                            >
                                {listOngoingEvent.map(i => (
                                    <Option key={"deleteSelection" + i.id} value={i.id}>
                                        {i.name}
                                    </Option>
                                ))}
                            </Select>
                        </div>
                    )
                }
                {
                    selectedOnGoingEvent && (
                        <>
                            <FormDataMasterEvent key={'deleteSection' + counterForm} getDataMasterEvent={(step, data) => getDataEvent(step, data)} formType={"formType"} getStateMount={(val) => setFormMounted(val)} defaultFormValue={formDataEvent} isDisabled={true} isWillDelete={true} />
                        </>

                    )
                }

            </Modal>

            <Modal onCancel={() => cancelFinish()} open={showSelectEventToFinish} footer={
                <>
                    {
                        !isDetailEvent && (
                            <div className="flex justify-between mt-[20px]">
                                <Button key="back" danger onClick={() => cancelFinish()}>
                                    Cancel
                                </Button>
                                <Button type="primary" style={{ backgroundColor: '#DD0000', color: 'white' }} onClick={() => doFinish()}>
                                    Submit
                                </Button>
                            </div>
                        )
                    }
                </>
            }>
                <FormFinishEvent key={'formfinish-'+counterFormFinsh} defaultFormValue={selectedEvent} getDataFinishEvent={(data) => getDataFinishEvent(data)} isDisabled={isDetailEvent} isFinish={isDetailEvent} listCertification={listCertificate} />
            </Modal>
        </div>
    </>
}

export default MasterEvent;