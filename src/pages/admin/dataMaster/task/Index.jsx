import React, { useEffect, useState } from "react";
import TaskTable from "./components/Table";
import ActionBar from "./components/ActionBar";
import Title from "./components/Title";
import MasterTask from "../../../../repositores/adminRepo/MasterTaskRepo";
import { Pagination, Modal, Button } from "antd";
import { SearchOutlined, ExclamationCircleFilled } from '@ant-design/icons';
import AlertUtility from "../../../../components/Alert/Alert";

const { confirm } = Modal;
const Task = () => {

    const [page, setPage] = useState(0);
    const [toggleRefresh, setToggleRefresh] = useState(false);
    const [loading, setLoading] = useState(true);
    const [limit, setLimit] = useState(5);
    const [totalItem, setTotalItem] = useState(0);
    const [search, setSearch] = useState(undefined);
  
    const [listTask, setListTask] = useState([]);

    const initialFetch = async() =>{
        const response = await MasterTask.getListData(page, limit, search);
        if(response.data.status === 200){
            setListTask(response?.data?.data?.content);
            setTotalItem(response?.data?.data?.totalElements)
            setLoading(false);
        }
    }

    const onChangePage = (page) => {
        setPage(page-1)
    }

    const showDeleteConfirm = (id) => {
        confirm({
          title: `Are you sure delete this Event ?`,
          icon: <ExclamationCircleFilled />,
          okText: 'Yes',
          okType: 'danger',
          cancelText: 'No',
          async onOk() {
            setLoading(true)
           let response = await MasterTask.deleteTask(id);
           if(response.data.status === 200){
             const response = await MasterTask.getListData(page, limit, search);
             setListTask(response?.data?.data?.content);
             setLoading(false)
             setToggleRefresh(!toggleRefresh)
           }else{
            AlertUtility.ErrorAlert({title: response.data.message});
            setLoading(false)
            setToggleRefresh(!toggleRefresh)
           }

          }
        });
    };

    useEffect(()=>{
        initialFetch()
    },[page, search, limit,])

    const onSearch = (data) => {
        setSearch(data.target.value)
    }

    return (
        <>
            <div className="container">
                <div className="w-[100%] p-[50px]">
                    <Title />
                    <ActionBar onSearch={onSearch}/>
                    <TaskTable DataTable={listTask} onDelete={showDeleteConfirm} isLoading={loading}/>
                    <div className="w-full flex justify-end my-5 pt-5 pb-10">
                        <Pagination current={page+1} onChange={onChangePage} pageSize={limit} total={totalItem} />
                    </div>
                </div>
            </div>
        </>
    );
};

export default Task;
