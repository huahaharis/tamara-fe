import React, { useState, useEffect } from 'react';
import TitleMasterAdmin from '../componets_global/TitleMaster';
import BadgesTable from './components/table';
import ModalEditBadges from './components/modal';
import SearchBar from '../componets_global/SearchBar';
import BadgesRepo from '../../../repositores/adminRepo/BadgesRepo';
import { Pagination, Form, notification} from 'antd';


const Badges = () => {
    const [ openModalEdit, setOpenModalEdit ] = useState(false);
    
    const [badgesForm] = Form.useForm();
    const [api, contextHolder] = notification.useNotification();

    const [idBadges, setIdBadges] = useState('');
    
    const [loading, setLoading] = useState(true);
    const [dataTable, setDataTable] = useState(null)  

    const [page, setPage] = useState(1)
    const [litmit, setLimit] = useState(5)
    const [totalItem, setTotalItem] = useState(0)
    const [search, setSearch] = useState(undefined)


    const [toggleRefresh, setToggleRefresh] = useState(false)

    useEffect(() => {
        async function fetchData() {
          setLimit(5)
          setLoading(true)
          const response = await BadgesRepo.getListBadges(page, litmit, search)
          setDataTable(response.data.data.content)
          setTotalItem(response.data.data.totalElements)
          setLoading(false)
        }
        fetchData()
      }, [page, toggleRefresh])
    
    const showEditModal = (item) => {
        setIdBadges(item.id)
        badgesForm.setFieldsValue({level: `Level ${item.level}`})
        badgesForm.setFieldsValue({name: item.name})
        badgesForm.setFieldsValue({xp_point: item.xp})
        setOpenModalEdit(true);
    };
    
    const handleCancelModalEdit = () => {
        setOpenModalEdit(!openModalEdit);
    };

    const onChangePage = (page) => {
        setPage(page)
    }

    const onChangeSearch = async(el) => {
        setPage(1)
        setLoading(true)
        const response = await BadgesRepo.getListBadges(page, litmit, el.target.value)
        setDataTable(response.data.data.content)
        setTotalItem(response.data.data.totalElements)
        setLoading(false)
    }

    const openNotificationWithIcon = (type, title, description) => {
        api[type]({
          message: title,
          description: description,
        });
      };

    const handleSubmitEditBadges = async(value) => {
        setLoading(true)
        const submit = {
            id: idBadges,
            name: value.name,
            xp: value.xp_point
        }

        const response = await BadgesRepo.editBadges(submit);

        if(response.data.status == 200){
            openNotificationWithIcon('success', "Data Berhasil Di edit!", "")
        } else {
            openNotificationWithIcon('error', response.data.message, "")
        }
        
        const responseList = await BadgesRepo.getListBadges(page, litmit, search)
        setDataTable(responseList.data.data.content)
        setTotalItem(responseList.data.data.totalElements)
        setLoading(false)
        setOpenModalEdit(!openModalEdit);
    }


    return (
        <>
         {contextHolder}
            <div className='container'>
                <div className='w-[100%] p-[50px]'>
                    <TitleMasterAdmin>Badges</TitleMasterAdmin>
                    <SearchBar onChangeSearch={onChangeSearch} />
                    <BadgesTable isLoading={loading} dataTable={dataTable} actionEdit={showEditModal}/>
                    <div className="w-full flex justify-end my-5 pt-5 pb-10">
                        <Pagination current={page} onChange={onChangePage} pageSize={litmit} total={totalItem} />
                    </div>
                    <ModalEditBadges 
                        open={openModalEdit} 
                        handleCancel={handleCancelModalEdit} 
                        formBadges={badgesForm}
                        valueEdit={handleSubmitEditBadges}
                        modalTitle={"Edit Badges"}
                        instruction="Edit your data below!"
                        buttonAction="Submit"
                    />
                </div>
            </div>
        </>
    );
};

export default Badges;