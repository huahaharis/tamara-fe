import React, { useEffect } from 'react'
import { useState } from 'react'
import { Button, Tabs, Card, Col, Row, Modal, notification } from 'antd'
import header from '../../../assets/images/Frame129.png'
import MasterVoucher from '../../../repositores/adminRepo/VoucherRepo'
import Coin from '../../../assets/icons/coin.png'

// import Item from "antd/es/list/Item";

function Reward() {
	const [totalcoins, setTotalCoins] = useState(100)
	const [level, setLevel] = useState(5)
	const [loading, setLoading] = useState(true)
	const [modalredeem, setModalRedeem] = useState(false)
	const [modalreward, setModalReward] = useState(false)
	const [dataTableVoucher, setDataTableVoucher] = useState(null)
	const [dataTableMyReward, setDataTableMyReward] = useState(null)
	const [totalItemVoucher, setTotalItemVoucher] = useState(0)
	const [totalItemMyReward, setTotalItemMyReward] = useState(0)
	const [litmit, setLimit] = useState(5)
	const [search, setSearch] = useState(undefined)
	const [page, setPage] = useState(1)
	const [toggleRefresh, setToggleRefresh] = useState(false)
	const [voucherredeem, setVoucherRedeem] = useState([])
	const [api, contextHolder] = notification.useNotification()
	const [imageError, setImageError] = useState(false)
	const [myVoucher, setMyVoucher] = useState({
		name: '',
		qty: 1,
		nominal: '',
		coin: 1,
		date: '',
		imageUrl: '',
		lvl: 1,
	})

	const openNotificationWithIcon = (type, title, description) => {
		api[type]({
			message: title,
			description: description,
		})
	}

	const Totalitem = () => {
		let sum = 0
		let gc = 0
		for (let key in voucherredeem) {
			sum += voucherredeem[key].count
			gc += voucherredeem[key].count * voucherredeem[key].gc
		}
		let response = { total: sum, gc: gc }
		// console.log(gc);
		return response
	}

	const OpenModal = () => {
		setModalRedeem(true)
	}

	const openMyReward = async (value) => {
		setMyVoucher(null)
		const response = await MasterVoucher.getVoucher(value)
		const result = response.data.data
		const tempres = {
			name: result.description,
			qty: 1,
			nominal: result.currency + ' ' + result.nominal,
			coin: result.gc,
			date: result.updated_date,
			imgUrl: result.image,
			lvl: result.level.level,
		}
		setMyVoucher(tempres)
		setModalReward(true)
	}

	const Increment = (value) => {
		const found = voucherredeem.findIndex((item) => item.id === value.id)
		const accitem = Totalitem().gc + value.gc > totalcoins
		if (accitem) {
			return
		}
		// console.log(value.gc);
		// console.log(Totalitem().gc);
		if (found !== -1) {
			let newarray = [...voucherredeem]
			newarray[found].count += 1
			setVoucherRedeem(newarray)
		} else {
			setVoucherRedeem([
				...voucherredeem,
				{
					id: value.id,
					gc: value.gc,
					image: value.image,
					description: value.description,
					currency: value.currency,
					nominal: value.nominal,
					count: 1,
				},
			])
		}
	}
	const Decrement = (value) => {
		const found = voucherredeem.findIndex((item) => item.id === value.id)
		if (found !== -1) {
			if (voucherredeem[found].count === 1) {
				let newarray = voucherredeem.filter((item) => item.id !== value.id)
				setVoucherRedeem(newarray)
			} else {
				let newarray = [...voucherredeem]
				newarray[found].count -= 1
				setVoucherRedeem(newarray)
			}
		} else {
			let newarray = voucherredeem.filter((item) => item.id !== value.id)
			setVoucherRedeem(newarray)
		}
	}

	const redeemVoucher = async () => {
		const submit = {
			voucher: {
				id: voucherredeem[0].id,
			},
			qty: voucherredeem[0].count,
		}
		const response = await MasterVoucher.postRedeemVoucher(submit)

		// console.log(response)
		setModalRedeem(false)
		setVoucherRedeem([])
		if (response.data.status == 200) {
			openNotificationWithIcon('success', 'Voucher Berhasil di redeem!', '')
		} else {
			openNotificationWithIcon('error', response.data.message, '')
		}
	}

	const handleImageError = () => {
		setImageError(true)
	}

	useEffect(() => {
		fetchMyReward()
		fetchTotalVoucher()
		fetchUser()
	}, [page, toggleRefresh])
	async function fetchTotalVoucher() {
		setLimit(5)
		setLoading(true)
		const response = await MasterVoucher.getListVoucher(page, litmit, search)
		// console.log(response.data.data)
		setDataTableVoucher(response.data.data.content)
		setTotalItemVoucher(response.data.data.totalElements)
		setLoading(false)
	}
	async function fetchMyReward() {
		setLimit(5)
		setLoading(true)
		const response = await MasterVoucher.getListMyReward(page, litmit, search)
		// console.log('myReward : ', response.data.data)
		setDataTableMyReward(response.data.data.content)
		setTotalItemMyReward(response.data.data.totalElements)
		setLoading(false)
	}
	async function fetchUser() {
		setLimit(5)
		setLoading(true)
		const response = await MasterVoucher.getUser()
		// console.log(response.data);
		setTotalCoins(response.data.data.gcTotal)
		setLevel(parseInt(response.data.data.badges.level))
		// console.log(level)
	}
	return (
		<>
			{contextHolder}
			<div className="w-full">
				<div className="header mt-0 m-0">
					<img
						className="object-cover object-center h-185 w-full"
						src={header}
					/>
				</div>
				<div
					className="content mr-4 mt-2"
					style={{ marginLeft: '3%' }}
				>
					<div className="flex flex-nowrap flex-1 flex-row-reverse w-full">
						<p className="text-yellow-600">{totalcoins} Coins</p>
						<img
							src={Coin}
							className="w-4 flex-initial mr-2 "
						/>
					</div>
					<Tabs style={{ marginTop: '-22px' }}>
						<Tabs.TabPane
							tab="Redeem Coins"
							key="Redeem Coins"
						>
							<Row>
								{dataTableVoucher &&
									dataTableVoucher.map((item) => {
										return (
											<Col
												span={12}
												className="p-3"
											>
												<Card className="gap ">
													<Row>
														{/* <Col span={12}>{item.urlImage}</Col> */}
														<Col
															className="flex justify-center"
															span={12}
														>
															{imageError ? (
																<img
																	className="w-[150px] h-[150px]"
																	src="/assets/images/logoTelkomsel.svg"
																	alt={item.urlImage}
																/>
															) : (
																<img
																	className="w-[150px] h-[150px]"
																	src={process.env.REACT_APP_BASE + 'api/showFile/' + item.image}
																	alt={item.urlImage}
																	onError={handleImageError}
																/>
															)}
														</Col>
														<Col span={12}>
															<div>{item.description}</div>
															<div>
																{item.currency} {item.nominal}
															</div>
															<div className="flex">
																<img
																	src={Coin}
																	className="w-4 flex-initial mr-2"
																/>
																<p className="text-yellow-600">{item.gc}</p>
															</div>
															{voucherredeem.find((value) => value.id === item.id) ? (
																<>
																	<div className="flex p-2">
																		<Button
																			style={{ borderRadius: '100%' }}
																			onClick={() => Decrement(item)}
																		>
																			-
																		</Button>
																		<h4 className="ml-2">
																			{voucherredeem.find((value) => value.id === item.id) &&
																				voucherredeem.find((value) => value.id === item.id).count}
																		</h4>
																		<Button
																			className="ml-2"
																			style={{ borderRadius: '100%' }}
																			onClick={() => Increment(item)}
																		>
																			+
																		</Button>
																	</div>
																</>
															) : (
																<>
																	<Button
																		className="bg-[#ff0000] text-white "
																		onClick={() => Increment(item)}
																		disabled={
																			item.level.level > level ||
																			item.gc > totalcoins ||
																			voucherredeem.length > 0
																		}
																	>
																		{item.level.level > level
																			? `Unlock at Level ${item.level.level}`
																			: 'Redeem'}
																	</Button>
																</>
															)}
														</Col>
													</Row>
												</Card>
											</Col>
										)
									})}
							</Row>
							{voucherredeem.length > 0 ? (
								<>
									<div className="fixed bottom-4 w-full left-12  ">
										<div
											className="mx-auto"
											style={{ alignContent: 'center' }}
										>
											<Button
												className=" mx-auto flex "
												style={{ width: '500px', backgroundColor: '#DD0000' }}
												onClick={OpenModal}
											>
												<div className="flex w-full ">
													<div
														className="flex flex-nowrap"
														style={{ color: 'white' }}
													>
														{Totalitem().total} item
													</div>

													<div className="flex flex-nowrap flex-1 flex-row-reverse">
														<div
															className="flex-initial"
															style={{ color: 'white' }}
														>
															{Totalitem().gc}
														</div>
														<img
															src={Coin}
															className="w-4 flex-initial mr-2"
														/>{' '}
													</div>
												</div>
											</Button>{' '}
										</div>
									</div>
								</>
							) : null}
						</Tabs.TabPane>

						<Tabs.TabPane
							tab="My Reward"
							key="My Reward"
						>
							<Row>
								{dataTableMyReward &&
									dataTableMyReward.map((item) => {
										return (
											<Col
												span={12}
												className="p-3"
											>
												<Card className="gap ">
													<Row>
														{/* <Col span={12}>{item.voucher.urlImage}</Col> */}
														<Col
															className="flex justify-center"
															span={12}
														>
															<img
																className="w-[150px] h-[150px]"
																src={
																	process.env.REACT_APP_BASE +
																	'api/showFile/' +
																	item.voucher.image
																}
																alt={
																	process.env.REACT_APP_BASE +
																	'api/showFile/' +
																	item.voucher.image
																}
															/>
														</Col>
														<Col span={12}>
															<div>{item.voucher.description}</div>
															<div>
																{item.voucher.currency} {item.voucher.nominal}
															</div>
															<div className="flex">
																<img
																	src={Coin}
																	className="w-4 flex-initial mr-2"
																/>
																{item.voucher.gc}
															</div>
															<div>quantity : {item.qty}</div>
															<Button
																className="bg-[#ff0000] text-white "
																onClick={() => openMyReward(item.voucher.id)}
															>
																See Voucher
															</Button>
														</Col>
													</Row>
												</Card>
											</Col>
										)
									})}
							</Row>
						</Tabs.TabPane>
					</Tabs>
				</div>
			</div>
			{/* modal redeem */}
			{/* {dataTable &&
        dataTable.map((item) => { */}
			<Modal
				open={modalredeem}
				onCancel={() => setModalRedeem(false)}
				title="Reedem Reward"
				footer=""
			>
				<div>
					<div>Item Detail</div>
					{voucherredeem.map((item) => {
						return (
							<>
								<Card>
									<Row>
										{/* <Col span={12}>{item.image}</Col> */}
										<Col span={12}>
											<img
												src={process.env.REACT_APP_BASE + 'api/showFile/' + item.image}
												alt={item.urlImage}
											/>
										</Col>
										<Col span={12}>
											<div>{item.description}</div>
											<div>
												{item.currency} {item.nominal}
											</div>
											<div className="flex-end">
												<img
													src={Coin}
													className="w-4 flex-initial mr-2"
												/>
												{item.gc}
											</div>
											<div>quantity : {item.count}</div>
										</Col>
									</Row>
								</Card>
							</>
						)
					})}
					{/* <div classname="flex">
            <input
              classname="mt-1 block w-full px-3 py-2 bg-white border border-slate-400 rounded-md text-sm shadow-sm placeholder-slate-400
      focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500
      disabled:bg-slate-50 disabled:text-slate-500 disabled:border-slate-200 disabled:shadow-none
      invalid:border-pink-500 invalid:text-pink-600
      focus:invalid:border-pink-500 focus:invalid:ring-pink-500"
              type="text"
              placeholder="Input promo code"
            ></input>
            <Button className="bg-[#ff0000] text-white ml-12 mt-4">Apply</Button>
          </div> */}
				</div>
				<div>
					<div className="flex mt-12 ml-5">
						Balance{' '}
						<img
							src={Coin}
							className="w-4 flex-initial ml-2 mr-1"
						/>
						<p className="text-yellow-600">{totalcoins}</p>
					</div>
					<div className="flex w-full h-7 bg-slate-100">
						<div className="flex flex-nowrap ml-5 my-auto">
							{Totalitem().total} item
						</div>

						<div className="flex flex-nowrap flex-1 flex-row-reverse my-auto mr-5">
							<div className="flex-initial text-yellow-600">{Totalitem().gc}</div>
							<img
								src={Coin}
								className="w-4 flex-initial mr-2"
							/>
						</div>
					</div>
					<div className="flex mx-auto gap-2">
						<Button
							className="flex w-full mt-3 bg-[#ff0000] text-white "
							onClick={() => redeemVoucher()}
						>
							<p className="w-full">Reedem</p>
						</Button>
						<Button
							className="flex w-full mt-3 bg-slate-600 text-white"
							onClick={() => setModalRedeem(false)}
						>
							<p className="w-full">Cancel</p>
						</Button>
					</div>
					{/* <Button className="bg-[#ff0000] text-white">
                {item.total} item{" "}
                <img src={Coin} className="w-4 flex-initial mr-2" />
                {item.gc}
              </Button> */}
				</div>
			</Modal>
			<Modal
				open={modalreward}
				onCancel={() => setModalReward(false)}
				title="Reward Detail"
				footer=""
			>
				<div>
					<div className="grid grid-cols-2 gap-4">
						{/* First Column */}
						<div className="col-span-1 p-4">
							{/* Content for the first column */}
							<div className="mb-2 ">
								<p className="text-xs text-gray-400">Reward Name</p>
								<h3 className="font-semibold">{myVoucher?.name}</h3>
							</div>
							<div className="mb-2 ">
								<p className="text-xs text-gray-400">Quantity</p>
								<h3 className="font-semibold">{myVoucher?.qty}</h3>
							</div>
							<div className="mb-2 ">
								<p className="text-xs text-gray-400">Nominal</p>
								<h3 className="font-semibold">{myVoucher?.nominal}</h3>
							</div>
							<div className="mb-2 ">
								<p className="text-xs text-gray-400">Coin Redeemed</p>
								<div className="grid grid-cols-6 gap-2 my-1">
									<img
										src={Coin}
										className=" col-span-1 w-4 flex-initial mr-2"
									/>
									<h3 className="font-semibold">{myVoucher?.coin}</h3>
								</div>
							</div>
							<div className="mb-2 ">
								<p className="text-xs text-gray-400">Level</p>
								<h3 className="font-semibold">{myVoucher?.lvl}</h3>
							</div>
							<div className="">
								<p className="text-xs text-gray-400">Reedemed on</p>
								<h3 className="font-semibold">{myVoucher?.date}</h3>
							</div>
						</div>

						{/* Second Column */}
						<div className=" flex col-span-1 p-4 items-center justify-center">
							{/* Content for the second column */}
							<div className="border-2 border-gray-200 rounded-md">
								<img
									className="w-[150px] h-[150px]"
									src={process.env.REACT_APP_BASE + 'api/showFile/' + myVoucher?.imgUrl}
									alt={process.env.REACT_APP_BASE + 'api/showFile/' + myVoucher?.imgUrl}
								/>
							</div>
						</div>
					</div>
				</div>
			</Modal>
		</>
	)
}
export default Reward
