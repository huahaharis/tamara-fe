import React from 'react';
import {Input} from 'antd';

const SearchBar = ({onChangeSearch}) => {
    return (
        <div className=" flex justify-end w-[100%]">
            <Input 
            className="w-[300px]"
            placeholder="Search Here"
            onChange={onChangeSearch}
            suffix={<img src="/assets/icons/search-icon.svg" alt="" />}
            />     
        </div>
    );
};

export default SearchBar;