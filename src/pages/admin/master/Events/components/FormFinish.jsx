import { Form, Input, Select, TimePicker, Button } from 'antd';
import { useState, useEffect } from 'react';
import { ExportOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { isNullOrEmpty } from '../../../../../utils/utils';
const formatTimePicker = 'HH:mm';
const { Option } = Select;

const FormFinishEvent = ({ formType = 'finish', defaultFormValue, isDisabled, getDataFinishEvent, listCertification, isFinish = false }) => {
    let titleModal = formType === "finish" ? "Finish Event" : "Edit Event"
    let subTitle = formType === "finish" ? "Finalize event result!" : "Please check your data below!"
    if(isFinish) {
        titleModal = "Event Details"
        subTitle = "Please check your data below!"
    }
    const [formEvent] = Form.useForm();
    const [listParticipant, setListParticipant] = useState([])
    const [mounted, setMounted] = useState(false)
    const [listWinner, setListWinner] = useState([{
        title: "",
        participant: {
            user: {
                id: ""
            }
        },
        gc: undefined,
        xp: undefined
    }])

    useEffect(async () => {
        formEvent.setFieldValue('name', defaultFormValue.name)
        formEvent.setFieldValue('startDate', defaultFormValue.startDate ) 
        formEvent.setFieldValue('endDate', defaultFormValue.endDate)
        formEvent.setFieldValue('startTime', defaultFormValue.startTime ? dayjs(defaultFormValue.startTime, formatTimePicker) : undefined)
        formEvent.setFieldValue('endTime', defaultFormValue.endTime ?  dayjs(defaultFormValue.endTime, formatTimePicker): undefined)
        setListParticipant(defaultFormValue.participants)
        if(isFinish) {
            setListWinner([])
            let champions = []
            if(listParticipant && listParticipant.length) {
                listParticipant.forEach(participants => {
                    if(participants?.isChampion) {
                        champions.push({
                            title: participants.title,
                            participant: {
                                user: {
                                    id: participants.id
                                }
                            },
                            gc: participants.extraGc,
                            xp: participants.extraXp
                        })
                    }
                })
                
                setListWinner(champions)
            }
            // listParticipant
        }
        setMounted(true)
        return (() => {
            setMounted(false)
        })
    }, [mounted])

    useEffect(() => {
        listWinner.map((winwer, index) => {
            formEvent.setFieldValue(`title-${index}`, winwer.title)
            formEvent.setFieldValue(`gc-${index}`, winwer.gc)
            formEvent.setFieldValue(`xp-${index}`, winwer.xp)
            formEvent.setFieldValue(`champion-${index}`, winwer.participant.user.id)
        })
    }, [listWinner])

    const handleAddRow = () => {
        if(listWinner.length !== listParticipant.length) {
            let temp = [...listWinner]
            temp.push({
                title: "",
                id: "",
                extraGc: undefined,
                extraXp: undefined
            })
            setListWinner(temp)
        }
    }

    const handleChange = () => {
        let listChampion = {championUser: []}
        if(listWinner.length) {
            listWinner.forEach((winner, index) => {
                listChampion.championUser.push({
                    title: formEvent.getFieldValue(`title-${index}`),
                    id: formEvent.getFieldValue(`champion-${index}`),
                    extraGc: formEvent.getFieldValue(`gc-${index}`),
                    extraXp: formEvent.getFieldValue(`xp-${index}`),
                    isChampion: true,
                })
            })
        }
        getDataFinishEvent(listChampion)
    }

    const openUrl = (url) => {
        if(!isNullOrEmpty(url)) {
            window.open(
                url,
                '_BLANK' 
            );
        }
    }


    return (<>
        <div className="w-full text-left" >
            <h3 className='font-semibold text-[20px] '>{titleModal}</h3>
            <p >{subTitle}</p>

            <div className="w-full mt-[20px]">
                <Form labelCol={{ flex: '110px' }} labelAlign="left" form={formEvent} colon={false} wrapperCol={{ flex: 1 }}>
                    <Form.Item label={
                        <label>Event Name 
                            {
                                !isFinish && (<span style={{ color: 'red' }}>*</span>)
                            }
                        </label>
                        } name="name">
                        <Input disabled  placeholder="Input Name" type='text' />
                    </Form.Item>
                    <div className='flex mt-[10px]'>
                        <div className='w-[80%]'>
                            <Form.Item label={
                                <label>
                                    Date 
                                    {
                                        !isFinish && (<span style={{ color: 'red' }}>*</span>)
                                    }
                                    </label>
                                } name="startDate">
                                <Input disabled placeholder="Start Date" type='date' />
                            </Form.Item>
                        </div>
                        <div className='ml-[20px] pt-[5px]'>-</div>
                        <div className='ml-[20px] pt-[5px]'>
                            <Form.Item name="endDate">
                                <Input disabled  placeholder="Start Date" type='date' />
                            </Form.Item>
                        </div>
                    </div>
                    <div className='flex mt-[10px]'>
                        <div className='w-[60%]'>
                            <Form.Item label={
                                <label>
                                    Time 
                                    {
                                        !isFinish && (<span style={{ color: 'red' }}>*</span>)
                                    }
                                </label>
                            } name="startTime">
                                <TimePicker disabled className='formTimePicker'  placeholder='Pick time' style={{ width: '100%' }} format={formatTimePicker} />
                            </Form.Item>
                        </div>
                        <div className='ml-[20px] pt-[5px]'>-</div>
                        <div className='ml-[20px] pt-[5px] w-[30%]'>
                            <Form.Item name="endTime">
                                <TimePicker disabled className='formTimePicker'  placeholder='Pick time' format={formatTimePicker} />
                            </Form.Item>
                        </div>
                    </div>
                    <hr />
                    <div className="flex justify-between mt-[20px] mb-[20px]">
                        <p className='font-semibold text-[16px]'>{isFinish ? 'Champions' : `Let’s set the champion!`}</p>
                        {
                            !isFinish ? (<Button type='link' danger onClick={() => handleAddRow()} >Add Row</Button>) : ''
                        }
                        
                    </div>
                    {
                        listWinner.length > 0 && (
                           listWinner.map((winner, index) => {
                            return (
                                <>
                                    <div key={"winner-list-"+index} className='w-full'>
                                        <div className='flex w-full justify-between'>
                                            <div className='w-[40%] pr-[10px]'>
                                                <Form.Item name={"title-"+index} initialValue={isFinish ? winner.title : ''}>
                                                    <Input  onChange={handleChange} disabled={isDisabled}  placeholder="Title" type='text' />
                                                </Form.Item>
                                            </div>
                                            <div className='w-[60%] pl-[10px]'>
                                                <Form.Item name={"champion-"+index} >
                                                    <Select
                                                        style={{ width: "100%" }}
                                                        placeholder="Choose the champion"
                                                        disabled={isDisabled}
                                                        onChange={handleChange}
                                                    >
                                                        {listParticipant.map(i => (
                                                            <Option key={i.id} value={i.id}>
                                                                {i.user.fullname}
                                                            </Option>
                                                        ))}
                                                    </Select>
                                                </Form.Item>
                                                <div className='flex'>
                                                    <div className='w-full pr-[5px]'>
                                                        <Form.Item name={"gc-"+index}>
                                                            <Input onChange={handleChange} disabled={isDisabled}  placeholder="Coin" type='number' />
                                                        </Form.Item>
                                                    </div>
                                                    <div className='w-full pl-[5px]'>
                                                        <Form.Item name={"xp-"+index}>
                                                            <Input onChange={handleChange} disabled={isDisabled}  placeholder="XP" type='number' />
                                                        </Form.Item>
                                                    </div>
                                                </div>

                                            </div>
                                        </div>
                                    </div>
                                </>
                            )
                           })
                        )
                    }
                    {
                        isFinish && (listCertification?.length > 0) && (
                            <>
                                <hr />
                                <div className="mt-[20px]">
                                    <p className='font-semibold text-[16px]'>Verification</p>
                                </div>
                                <table className='w-full my-[20px]'>
                                    <tbody>
                                        {
                                            listCertification.map((certification, index) => (
                                                <tr key={'row-certification-'+index}>
                                                    <td>{certification.fullname}</td>
                                                    <td className='w-[20%] text-center'>
                                                        {
                                                            isNullOrEmpty(certification.urlAttandance) ? '-' : 
                                                            <Button type='link' onClick={() => openUrl(certification.urlAttandance)}>
                                                                <div className='flex'>
                                                                    <p>Attandance</p>
                                                                    <ExportOutlined style={{fontSize: '10px', marginLeft: '5px', marginTop: '6px'}}/>
                                                                </div> 
                                                            </Button>
                                                        }
                                                        
                                                    </td>
                                                    <td className='w-[20%] text-center'>
                                                        {
                                                            isNullOrEmpty(certification.urlCertificate) ? '-' : 
                                                            <Button type='link' onClick={() => openUrl(certification.urlCertificate)}>
                                                                <div className='flex'>
                                                                    <p>Certificate</p>
                                                                    <ExportOutlined style={{fontSize: '10px', marginLeft: '5px', marginTop: '6px'}}/>
                                                                </div> 
                                                            </Button>
                                                        }
                                                        
                                                    </td>
                                                </tr>
                                            ))
                                        }
                                        
                                    </tbody>
                                </table>
                            </>
                        )
                    }

                </Form>
            </div>

        </div>
    </>)
}

export default FormFinishEvent