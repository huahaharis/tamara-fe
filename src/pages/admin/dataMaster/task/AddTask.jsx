import React, { useEffect, useState } from "react";
import Input from "./components/Input";
import MasterTask from "../../../../repositores/adminRepo/MasterTaskRepo";
import { useLocation, useNavigate } from "react-router-dom";
import RouteAdm from "../../../../services/routeAdm";

const AddTask = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [dataHeader, setDataHeader] = useState({
        title: "",
        description: "",
    })
    const [question, setQuestion] = useState([
        {
            "myId": 1,
            "question": "",
            "isDeleted": false,
            "answer": [
                {
                    "answer": "",
                    "aplabet": "A",
                    "isAnswer": true
                },
                {
                    "answer": "",
                    "aplabet": "B",
                    "isAnswer": true
                },
                {
                    "answer": "",
                    "aplabet": "C",
                    "isAnswer": true
                },
                {
                    "answer": "",
                    "aplabet": "D",
                    "isAnswer": true
                }
            ]
        }
    ])

    useEffect(()=>{ 
        if(location.state?.screen === "EDIT"){
            setDataHeader({
                title: location.state.data.title,
                description: location.state.data.description
            })
            
            location.state?.data?.question.map((res, index)=>(
                res.myId = 1
            ))
            setQuestion(location.state.data.question);
        }
    },[location])

    const appendQuestion = (myId) => {
        let data = {
            myId: myId + 1,
            question: "",
            isDeleted: false,
            answer: [
                {
                    "answer": "",
                    "aplabet": "A",
                    "isAnswer": true
                },
                {
                    "answer": "",
                    "aplabet": "B",
                    "isAnswer": true
                },
                {
                    "answer": "",
                    "aplabet": "C",
                    "isAnswer": true
                },
                {
                    "answer": "",
                    "aplabet": "D",
                    "isAnswer": true
                }
            ]
        }
        const array = [...question];
        array.splice(question.length, 0, data);
        setQuestion(array)
    }

    const removeQuestion = (myId) => {
        if (question.length !== myId && location.state?.screen !== "EDIT") {
            const array = [...question];
            const index = question.findIndex((arr) => arr.myId === myId);
            array.splice(index, 1);
            setQuestion(array)
        }else if(location.state?.screen === "EDIT"){
            if(question.length > 1){
                const array = [...question];
                const find = question.find((arr) => arr.myId === myId);
                const index = question.findIndex((arr) => arr.myId === myId);
                find.isDeleted = true
                array.splice(index, 1)
                array.splice(index, 0, find);
                setQuestion(array)
            }

        }
    }


    const duplicateQuestion = (myId) => {
        const array = [...question];
        const index = question.filter((arr) => arr.myId === myId);
        let appendNew = {
            myId: index[0].myId + 1,
            question: index[0].question,
            answer: index[0].answer,
            isDeleted: false
        }
        array.splice(myId + 1, 0, appendNew);
        setQuestion(array)
    }

    const insertHeader = (data) => {
        setDataHeader({
            ...dataHeader,
            [data.target.name]: data.target.value
        })
    }

    const insertDynamicQuestion = (data, myId) => {
        let array = question.find((res) => res.myId === myId)
        array.question = data.target.value
    }

    const insertDynamicAnswer = (data, myId, key) => {
        let array = question.find((res) => res.myId === myId)
        let answer = array.answer.find((arr) => arr.aplabet === key)
        answer.answer = data.target.value
    }

    const saveData = async() => {
        let tempQuest = [] 
        question.map((res, index)=>{
            let tempAnws = []
            res.answer.map((arr, indx)=>{
                if (location.state?.screen !== "EDIT") {
                    const answ = {
                        "answer": arr.answer,
                        "alphabet": arr.aplabet,
                        "isAnswer": arr.isAnswer
                    }
                    tempAnws.push(answ)
                } else {
                    const answ = {
                        "id": arr.id,
                        "answer": arr.answer,
                        "alphabet": arr.alphabet,
                        "isAnswer": arr.isAnswer
                    }
                    tempAnws.push(answ)
                }
            })
            if (location.state?.screen !== "EDIT") {
                const quest = {
                    "question": res.question,
                    "answer": tempAnws,
                    "isDeleted": res.isDeleted
                }
                tempQuest.push(quest)
            } else {
                const quest = {
                    "id": res?.id,
                    "question": res.question,
                    "answer": tempAnws,
                    "isDeleted": res.isDeleted
                }
                tempQuest.push(quest)
            }
        })
        if (location.state?.screen !== "EDIT") {
            const postData = {
                "title": dataHeader.title,
                "description": dataHeader.description,
                "question": tempQuest
            }
            const response = await MasterTask.createTask(postData)
            if (response.data?.status === 200) {
                navigate(RouteAdm.task)
            }
        } else {
            const postData = {
                "id": location.state?.data?.id,
                "title": dataHeader.title,
                "description": dataHeader.description,
                "question": tempQuest
            }
            const response = await MasterTask.updateTask(postData)
            if (response.data?.status === 200) {
                navigate(RouteAdm.task)
            }
        }
    }

    return (
        <>
            <div className="container">
                <div className='bg-red-100 w-[100%] h-auto'>
                    <div className="bg-white w-[100%] p-[50px]">
                        <div className='mb-10'>
                            <div className='text-2xl font-bold'>Task</div>
                        </div>
                    </div>
                    <div className='bg-red-100 w-[100%] h-full mt-[-50px] pb-40 px-20 pt-5'>
                        <div className='flex flex-row justify-between'>
                            <div className='bg-white flex text-black w-[80px] h-[30px] justify-center items-center rounded-[7px] cursor-pointer' onClick={()=>navigate(RouteAdm.task)}>
                                <img src="/assets/icons/arrow-back.svg" alt="" className="cursor-pointer w-4 h-4" />
                                <span className="text-sm ml-2">Back</span>
                            </div>
                            <div className='bg-red-600 flex text-white w-[80px] h-[30px] justify-center items-center rounded-[7px] cursor-pointer' onClick={saveData}>
                                <img src="/assets/icons/download.svg" alt="" className="cursor-pointer w-4 h-4" />
                                <span className="text-sm ml-2">Save</span>
                            </div>
                        </div>
                        <div className='bg-white w-[100%] h-[150px] mt-10 rounded-[20px]'>
                            <div className='bg-red-500 w-full h-5 rounded-t-[20px]'></div>
                            <div className='ml-10 mt-4 w-[500px] flex flex-col'>
                                <Input inputTitle={"title"} value={dataHeader.title} wmyIdth={'450px'} placeholder={"Task Title"} sizeText={32} styleInput="input-title" onChange={(data) => insertHeader(data)} />
                                <Input inputTitle={"description"} value={dataHeader.description} wmyIdth={'450px'} placeholder={"Task Description"} sizeText={24} styleInput="input-name" onChange={(data) => insertHeader(data)} />
                            </div>
                        </div>
                        {question.map((arr, index) => {
                            return(
                            <>
                            {arr.isDeleted == false && (
                                    <div myId={index + 1} key={index} className=' flex flex-row bg-white w-[100%] h-[300px] mt-10 rounded-[20px]'>
                                        <div className='bg-red-500 w-4 h-full rounded-l-[20px]'></div>
                                        <div className='ml-10 mt-5 w-[100%] flex flex-col'>
                                            <div className="border-b-2 border-[#A8A8A8] w-[93%]">
                                                <Input value={arr.question} width={'100%'} placeholder={`Question ${index + 1} `} sizeText={22} styleInput="input-name" onChange={(data) => insertDynamicQuestion(data, arr.myId)} />
                                            </div>
                                            {arr?.answer.map((res, myId) => (
                                                <div key={myId} className="mt-2 flex items-center">
                                                    <div className="h-4 w-4 border-2 rounded-xl mr-4" />
                                                    <Input value={res.answer} width={'450px'} placeholder={`Answer ${res.aplabet}`} sizeText={18} styleInput="input-answer" onChange={(data) => insertDynamicAnswer(data, arr.myId, res.aplabet)} />
                                                </div>
                                            ))}
                                            <div className="border-b-2 border-[#A8A8A8] w-[93%] mt-4" />
                                            <div className="flex flex-row w-[93%] justify-end mt-4">
                                                <div className="mr-4 flex justify-center items-center cursor-pointer" onClick={() => removeQuestion(arr.myId)}>
                                                    <img src="/assets/icons/delete.svg" alt="" className="w-4 h-4 mr-2" />
                                                    <span>Delete</span>
                                                </div>
                                                <div className="flex justify-center items-center cursor-pointer" onClick={() => duplicateQuestion(arr.myId)}>
                                                    <img src="/assets/icons/duplicate.svg" alt="" className="w-4 h-4 mr-2" />
                                                    <span>Duplicate</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    )}
                                    {question?.length === index + 1 && (
                                        <div
                                            onClick={() => appendQuestion(arr.myId)}
                                            className='bg-white flex w-[100%] border-2 border-dashed h-[50px] mt-10 rounded-[10px] justify-center items-center cursor-pointer'
                                        >
                                            <img src="/assets/icons/add.svg" alt="" className="cursor-pointer w-4 h-4" />
                                            <span className="ml-2 text-sm"> Add New Question</span>
                                        </div>
                                    )}
                        </>
                            )
                        })}
                    </div>
                </div>
            </div>
        </>
    );
};

export default AddTask;
