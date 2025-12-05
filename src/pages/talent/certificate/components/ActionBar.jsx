import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Input } from 'antd';
import {
    changeState
} from '../../../../features/certificateTalentSlice'

const ActionBarCertificate = ({handleInput, actionSearch}) =>{

    const dispatch = useDispatch();

    const { activeTab } = useSelector(state => state.certificateTalent)

    const changeActiveTab = (value) => {
        dispatch(changeState({stateProp: 'currentPage', valueProp: 0}));
        dispatch(changeState({stateProp: 'previousPage', valueProp: false}));
        dispatch(changeState({stateProp: 'nextPage', valueProp: false}));
        dispatch(changeState({stateProp: "activeTab", valueProp: value}));
        dispatch(changeState({stateProp: "formSearch", valueProp: ''}));
    };

    return (
        <div className='flex flex-row px-6 py-2 border-b-2'>
            <div className='w-1/6 px-2 flex justify-between font-semibold text-sm'>
                <button 
                disabled={ activeTab === "certificate" }
                className={ activeTab === "certificate" ? 'text-black' : 'text-slate-400' }
                onClick={(event) => event.preventDefault(changeActiveTab("certificate"))}
                >
                    My Certificate
                </button>
                <button
                disabled={ activeTab === "revoked" }
                className={ activeTab === "revoked" ? 'text-black' : 'text-slate-400' }
                onClick={(event) => event.preventDefault(changeActiveTab("revoked"))}
                >
                    Revoked
                </button>
            </div>
            <div className='flex w-5/6 justify-end grid content-center'>
                <Input 
                className="w-[300px] h-[35px]"
                placeholder="Search Here"
                suffix={<img src="/assets/icons/search-icon.svg" alt="" />}
                onChange={(event) => handleInput("formSearch", event.target.value)}
                onKeyDown={event => actionSearch(event)}
                />
            </div>
        </div>
    )
}

export default ActionBarCertificate;