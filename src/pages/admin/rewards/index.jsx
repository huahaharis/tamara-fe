import React, { useEffect, useState } from 'react'
import TitleMasterAdmin from '../componets_global/TitleMaster'
import { Alert, Button, Form, Modal, Switch, Table, notification } from 'antd'
import deleteIcon from '../../../assets/icons/delete.png'
import './index.css'
import ModalRewards from './components/ModalRewards'
import TabelContent from './components/TabelContent'
import ButtonAddRewards from './components/ButtonAddRewards'
import RewardsRepo from '../../../repositores/adminRepo/RewardsRepo'
import BadgesRepo from '../../../repositores/adminRepo/BadgesRepo'
import SearchBar from '../componets_global/SearchBar'

const Rewards = () => {
	const [form] = Form.useForm()
	const [openModalAdd, setOpenModalAdd] = useState(false)
	const [openModalEdit, setOpenModalEdit] = useState(false)
	const [openModalDelete, setOpenModalDelete] = useState(false)
	const [listData, setListData] = useState()
	const [listLevel, setListLevel] = useState()
	const [dataEdit, setDataEdit] = useState()
	const [id, setId] = useState()
	const [contextHolder] = notification.useNotification()

	const [toggleRefresh, setToggleRefresh] = useState(false)
	const [loading, setLoading] = useState(true)
	const [page, setPage] = useState(1)
	const [litmit, setLimit] = useState(5)

	const columns = [
		{
			title: '',
			dataIndex: 'urlImage',
			key: 'urlImage',
			render: (data) => (
				<img
					src={data}
					alt={data}
					className="w-[100px] h-[100px] overflow-hidden"
				/>
			),
		},
		{
			title: 'Name',
			dataIndex: 'description',
			key: 'description',
		},
		{
			title: 'Nominal',
			dataIndex: 'nominal',
			key: 'nominal',
			render: (nominal) => {
				return nominal.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
			},
		},
		{
			title: 'Coin',
			dataIndex: 'gc',
			key: 'gc',
		},
		{
			title: 'Stock',
			dataIndex: 'quota',
			key: 'quota',
		},
		{
			title: 'Level Required',
			dataIndex: 'level',
			key: 'level',
			render: (props) => {
				return props.level
			},
		},
		{
			title: 'Status',
			dataIndex: 'status',
			key: 'status',
			render: (status, data) => {
				return (
					<Switch
						onClick={(dataClick) =>
							handleGetDataModalEdit(
								'success',
								data,
								dataClick ? 'ACTIVE' : 'INACTIVE'
							)
						}
						checked={status.toUpperCase() === 'ACTIVE'}
					/>
				)
			},
		},
		{
			title: 'Action',
			dataIndex: 'id',
			key: 'id',
			render: (id) => {
				return (
					<div className="flex">
						<div
							onClick={() => {
								handleClickEditModal(id)
								setId(id)
							}}
							className="mr-[30px] border-2 decoration-red-600 border-red-600 w-[65px] text-white text-sm flex justify-center items-center rounded-[7px] cursor-pointer h-[25px]"
						>
							<span className="text-red-600">Edit</span>
						</div>
						<img
							src={deleteIcon}
							alt="delete"
							onClick={() => {
								setId(id)
								setOpenModalDelete(true)
							}}
						/>
					</div>
				)
			},
		},
	]

	useEffect(() => {
		FetchData()
		// onChangeSearch()
	}, [page, toggleRefresh])

	const FetchData = async () => {
		setLimit(5)
		setLoading(true)
		const response = await RewardsRepo.getListRewards(1, 10)
		const responseListLevel = await BadgesRepo.getListBadges(1, 10)
		if (response.status === 200) setListData(response?.data.data.content)
		if (responseListLevel.status === 200)
			setListLevel(responseListLevel?.data.data.content)
		else console.log('error', response)
		setLoading(false)
		return response
	}

	const onChangeSearch = async (el) => {
		setPage(1)
		setLoading(true)
		setListData(null)
		const response = await RewardsRepo.getRewards(1, 10, el.target.value)
		setListData(response.data.data.content)
		// setTotalItem(response.data.data.totalElements)
		console.log(listData)
		setLoading(false)
	}

	const handleClickDeleteModal = async () => {
		const response = await RewardsRepo.deleteRewards({ id })
		FetchData()
		setOpenModalDelete(false)
	}

	const handleClickEditModal = async (id) => {
		setOpenModalEdit(true)
		// const response = await RewardsRepo.getListByID(id);
		const filterListByID = listData.filter((data) => data.id === id)
		setDataEdit(filterListByID[0])
	}

	const handleGetDataModalAdd = async (status, data) => {
		const paramDataAdd = {
			description: data.name,
			currency: 'IDR',
			nominal: data.nominal,
			gc: data.coin,
			status: 'ACTIVE',
			image: data.icon?.file.response.data.fileName,
			quota: data.stock,
			level: {
				id: data['level required'],
			},
		}
		if (status === 'success') {
			// getData from modal
			const response = await RewardsRepo.addRewards(paramDataAdd)
			if (response.status === 200 && response.data.status === 200) {
				FetchData()
				setOpenModalAdd(false)
			} else {
				alert(`Error: ${response.data?.status} - ${response.data?.message}`)
				console.log('Error addData', response)
			}
		}
	}

	const handleGetDataModalEdit = async (status, data, dataStatus) => {
		const paramDataEdit = {
			id: id || data.id,
			description: data.name || data.description,
			currency: 'IDR',
			nominal: data.nominal,
			gc: data.coin || data.gc,
			status: dataStatus || dataEdit?.status,
			image:
				data.icon?.file?.response.data.fileName || dataEdit?.image || data?.image,
			quota: data.stock || data.quota,
			level: {
				id: data.level?.id || data['level required'] || dataEdit?.level?.id,
			},
		}
		if (status === 'success') {
			const response = await RewardsRepo.editRewards(paramDataEdit)
			if (response.status === 200 && response.data.status === 200) {
				FetchData()
				setOpenModalEdit(false)
				setDataEdit(null)
				setId(null)
			} else {
				alert(`Error: ${response.data?.status} - ${response.data?.message}`)
				console.log('Error editData', response)
			}
		}
	}

	return (
		<>
			{/* {contextHolder} */}
			<div className="container">
				<div className="w-[100%] p-[50px]">
					<TitleMasterAdmin>Rewards</TitleMasterAdmin>
					<div className="flex gap-2">
						<SearchBar onChangeSearch={onChangeSearch} />
						<ButtonAddRewards onClick={() => setOpenModalAdd(true)} />
					</div>
					<TabelContent
						className="styleTabel"
						dataSource={listData}
						columns={columns}
					/>
					<ModalRewards
						intanceForm={form}
						listLevel={listLevel}
						getData={handleGetDataModalAdd}
						dataEdit={null}
						openModal={openModalAdd}
						onClick={() => {
							setOpenModalAdd(false)
							form.resetFields()
						}}
						title={'Add'}
					/>
					<ModalRewards
						intanceForm={form}
						listLevel={listLevel}
						getData={handleGetDataModalEdit}
						dataEdit={dataEdit}
						openModal={openModalEdit}
						onClick={() => {
							setOpenModalEdit(false)
							form.resetFields()
							setDataEdit(null)
						}}
						title={'Edit'}
					/>
					<Modal
						className="w-[115px]"
						width={315}
						footer={null}
						open={openModalDelete}
						onOk={handleClickDeleteModal}
						onCancel={() => setOpenModalDelete(false)}
					>
						<div className="flex flex-col justify-center items-center gap-[30px] mt-[30px] text-center">
							<p>Are you sure?</p>
							<p className="text-center">
								Do you really want to delete these recordss? This process cannot be
								undone
							</p>
							<div className="flex gap-[10px]">
								<Button onClick={() => setOpenModalDelete(false)}>Cancel</Button>
								<Button onClick={handleClickDeleteModal}>Delete</Button>
							</div>
						</div>
					</Modal>
				</div>
			</div>
		</>
	)
}

export default Rewards
