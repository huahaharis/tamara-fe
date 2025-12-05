import React from 'react';
import {Input} from 'antd';

const ActionBarMaster = ({buttonTitle, actionButton, handleInput }) => {
    return (
        <div className=" flex justify-end w-[100%]">
            {handleInput && (
                <Input 
                className="w-[300px]"
                placeholder="Search Here"
                suffix={<img src="/assets/icons/search-icon.svg" alt="" />}
                onChange={(event) => handleInput(event.target.value)}
            />
                )
            }
            <div 
                onClick={actionButton}
                className='bg-red-600 ml-5 w-[150px] h-[30px] text-white text-sm flex justify-center items-center rounded-[7px] cursor-pointer'
            >
                {buttonTitle}
            </div>      
        </div>
    );
};

export default ActionBarMaster;