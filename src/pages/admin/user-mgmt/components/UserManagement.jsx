import React, { useState, useEffect} from 'react'
import { Pagination, Table } from 'antd'
import ModalEdit from './ModalEdit';
import { COLUMNS_MANAGEMENT } from './columns.state';
import AlertUtility from '../../../../components/Alert/Alert';
import SkeletonTable from '../../../../components/general/SkeletonTable';
import MasterUserManagementRepo from '../../../../repositores/adminRepo/UserManagement';

const UserManagement = () => {

  const [loading, setLoading] = useState(false)
  const [currentTalent, setCurrentTalent] = useState(null)
  const [show, setShow] = useState(false)
  const [page, setPage] = useState(0)
  const [dataUser, setDataUser] = useState([])
  const [totalData, setTotalData] = useState(0)

  const closeModal = (refresh) => {
    setShow(false)
    if (refresh) {
      getDataUser(page)
    }
  }

  const onClickEdit = (record) => {
    setCurrentTalent(record)
    setShow(true)
  }

  const getDataUser = async (p = 0) => {
    try {
      setLoading(true)
      const { data } = await MasterUserManagementRepo.getUserManagement(p)
      const result = data.data.content.map(user => {
        return {
          key: user.id,
          image: "",
          name: user.fullname,
          email: user.username,
          status: user.status,
          role: user.roles[0].name,
          action: "",
          roleId: user.roles[0].id
        }
      })
      setPage(data.data.number)
      setDataUser(result)
      setTotalData(data.data.totalElements)
    } catch (error) {
      setPage(0)
      setDataUser(0)
      setDataUser([])
      AlertUtility.ErrorAlert({title: error.response.message})
    } finally {
      setLoading(false)
    }
  }

  const changePagination = (p) => {
    getDataUser(p - 1)
  }
  

  const renderColumnsButton = () => {
    columns[5].render = (_, record) => (
      <>
        <div
          onClick={() => onClickEdit(record)}
          className="w-[76px] text-center rounded bg-[#DD0000] text-white font-semibold py-1 cursor-pointer"
        >
          Edit
        </div>
      </>
    )
  }

  useEffect(() => {
    getDataUser()
    renderColumnsButton()
  }, [])
  

  const columns = COLUMNS_MANAGEMENT

  return (
    <div className='pb-6'>
      {
        loading ? 
        <SkeletonTable /> : 
        <>
          <Table 
            columns={columns} 
            dataSource={dataUser} 
            pagination={false} 
            className='font-semibold mb-4' 
          />
          <ModalEdit show={show} closeModal={closeModal} talent={currentTalent}  />
          <Pagination
            current={ page + 1}
            total={totalData} 
            showSizeChanger={false}
            onChange={(p) => changePagination(p)}
            className='flex justify-center'
          />
        </>
      }
    </div>
  )
}

export default UserManagement