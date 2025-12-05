import TableEvent from "./components/TableEvent";
import { Input, Button, Pagination, Modal } from "antd";
import { SearchOutlined, ExclamationCircleFilled } from '@ant-design/icons';
import { useState, useEffect } from "react";
import MasterEventRepo from "../../../../repositores/adminRepo/MasterEventRepo";
import FormMasterEvent from "./components/FormMasterEvent";
import FormMasterEventTask from "./components/FormMasterEventTask";
import { isNullOrEmpty } from "../../../../utils/utils";
import AlertUtility from "../../../../components/Alert/Alert";

const { confirm } = Modal;
const defaultForm = {
  name: null,
  grade: null,
  gc: null,
  xp: null,
  description: null,
  preReiqusition: null,
  image: null,
  isCertificateVerification: false,
  gradeCertificateVerification: null,
  isAttandanceVerification: false,
  gradeAttandanceVerification: null,
  eventType: { id: null },
  journey: { id: null },
  certificate: {id: null},
  masterEventTasks: []
}

const ListMasterEvent = () => {
  const [loading, setLoading] = useState(true);
  const [dataTable, setDataTable] = useState(null)

  const [page, setPage] = useState(1)
  const [litmit, setLimit] = useState(5)
  const [totalItem, setTotalItem] = useState(0)
  const [search, setSearch] = useState(undefined)

  const [toggleRefresh, setToggleRefresh] = useState(false)
  const [counterForm, setCounterForm] = useState(1)

  const [showModalForm, setShowModalForm] = useState(false)

  const [stepForm, setStepForm] = useState(0)
  const [formMasterEvent, setFormMasterEvent] = useState({...defaultForm})
  const [formType, setFormType] = useState("add")

  const [uploadFile, setUploadFile] = useState(undefined)
  const [disabledStepOne, setDisabledStepOne] = useState(true)
  const [formMounted, setFormMounted] = useState(false)

  const [fileNameExist, setFileNameExist] = useState(undefined)

  useEffect(() => {
    setFileNameExist(undefined)
    async function fetchData() {
      try {
        setLimit(5)
        setLoading(true)
        const response = await MasterEventRepo.getListMasterEvent(page, litmit, search)
        if (!response.data.data) throw new Error ()
        setDataTable(response?.data?.data?.content)
        setTotalItem(response?.data?.data?.totalElements)
        setLoading(false)
      }
      catch (error) {
        AlertUtility.ErrorAlert({title: "Failed to get all Data master event"})
        setLoading(false)
      }
    }
    fetchData()
    
    return () => {setLoading(false)};
    
  }, [page, toggleRefresh])

  const onChangePage = (page) => {
    setPage(page)
  }

  const selectForDelete = (selectedData) => {
    showDeleteConfirm(selectedData)
  }

  const onChangeSearch = (el) => {
    setLoading(true)
    setTimeout(() => {
      setSearch(el.target.value)
      setPage(1)
    }, 2000)
  }

  const refreshForm = () => {
    setFileNameExist(undefined)
    setFormMasterEvent({...defaultForm})
    setStepForm(0)
    let tempCounter= counterForm + 1
    setCounterForm(tempCounter)
    setShowModalForm(false)
    setFormMounted(false)
  }

  const contentRender = (selectedData) => {
    return (<>
      <table className="w-full table-auto border-[2px] " >
        <thead>
          <tr >
            <th className="px-2" colSpan={3}>{selectedData.name}</th>
          </tr>
        </thead>
        <tbody>
          {
            selectedData.masterEventTasks.length ? selectedData.masterEventTasks.map((task, idx) => (
              <tr key={task.id + idx}>
                <td className="px-2">
                  {idx + 1}
                </td>
                <td >
                  {task.task.title}
                </td>
                <td className="px-2">
                  {task.type.name}
                </td>
              </tr>
            )) : <></>
          }
        </tbody>
      </table>
    </>)
  }

  const showDeleteConfirm = (selectedData) => {
    confirm({
      title: `Are you sure delete this Event ?`,
      icon: <ExclamationCircleFilled />,
      content: contentRender(selectedData),
      okText: 'Yes',
      okType: 'danger',
      cancelText: 'No',
      async onOk() {
        setLoading(true)
        const reponseDelete = await MasterEventRepo.deleteMasterEvent(selectedData.id)
        if(reponseDelete.data.status === 200) {
          AlertUtility.SuccessAlert({title: reponseDelete?.data?.message})
        } else {
          AlertUtility.ErrorAlert({title: reponseDelete?.data?.message})
        }
        setToggleRefresh(!toggleRefresh)
        setLoading(false)
      }
    });
  };

  const showModalAddEvent = () => {
    let tempCounter= counterForm + 1
    setStepForm(0)
    setCounterForm(tempCounter)
    setFormMounted(false)
    setFormType("add")
    setShowModalForm(true)
    
  }

  const handleNextStep = () => {
    let tempStep = stepForm
    setStepForm(tempStep + 1)
  }

  const handleBackStep = () => {
    let tempStep = stepForm
    setStepForm(tempStep - 1)
  }

  const getDataMasterEvent = (step, data) => {
    let tempForm = {...formMasterEvent}
    switch (step) {
      case 1:
        tempForm.isCertificateVerification = data.isCertificateVerification
        tempForm.gradeCertificateVerification = Number(data.gradeCertificateVerification)
        tempForm.isAttandanceVerification = data.isAttandanceVerification
        tempForm.gradeAttandanceVerification = Number(data.gradeAttandanceVerification)
        tempForm.masterEventTasks = data.masterEventTasks
        break;
    
      default:
        tempForm.name = data.getFieldValue("name")
        tempForm.eventType = {id: data.getFieldValue("eventType")}
        tempForm.image = data.getFieldValue("image")
        tempForm.grade = Number(data.getFieldValue("grade"))
        tempForm.gc = Number(data.getFieldValue("gc"))
        tempForm.xp = Number(data.getFieldValue("xp"))
        tempForm.journey = {id: data.getFieldValue("journey")}
        tempForm.certificate = {id: data.getFieldValue("certificate")}
        tempForm.preReiqusition = data.getFieldValue("preReiqusition")
        tempForm.description = data.getFieldValue("description")
        if(isNullOrEmpty(data.getFieldValue("name")) || isNullOrEmpty(data.getFieldValue("eventType")) || 
        isNullOrEmpty(data.getFieldValue("grade")) || isNullOrEmpty(data.getFieldValue("gc")) || isNullOrEmpty(data.getFieldValue("xp")) 
        || isNullOrEmpty(data.getFieldValue("journey"))) {
          setDisabledStepOne(true)
        } else {
          setDisabledStepOne(false)
        }
        break;
    }
    setFormMasterEvent(tempForm)
  }

  const submitAddMasterEvent = async () => {
    
    setLoading(true)
    let tempForm = {...formMasterEvent}
    let counterGrade = 0
    if(tempForm.isCertificateVerification) {
      counterGrade =+ Number(tempForm.gradeCertificateVerification)
    }
    if(tempForm.isAttandanceVerification) {
      counterGrade =+ Number(tempForm.gradeAttandanceVerification)
    }
    if(tempForm.masterEventTasks.length == 0 || isNullOrEmpty(tempForm.masterEventTasks)) {
      setLoading(false)
      AlertUtility.ErrorAlert({title: "Task is required"})
      return
    }
    tempForm.masterEventTasks.forEach(value => {
      counterGrade =+  Number(value.grade)
    })
    // if(counterGrade !== 100) {
    //   setLoading(false)
    //   AlertUtility.ErrorAlert({title: "Total Grade from list task or/and Certificate Verification or/and Attandance Verification Must Equals with 100"})
    //   return
    // }
    setLimit(5)
    if(uploadFile) {
      const responseUpload = await MasterEventRepo.uploadImage(uploadFile, fileNameExist)
      if(responseUpload?.data?.data?.fileName) {
        tempForm.image = responseUpload?.data?.data?.fileName
        setFormMasterEvent(tempForm)
      }
    }
    let responseApi = null
    if(formType == 'add') {
      responseApi = await MasterEventRepo.addMasterEvent(tempForm)
    } else {
      responseApi = await MasterEventRepo.updateMasterEvent(tempForm)
      setFormType("add")
    }
    setFileNameExist(undefined)
    setDisabledStepOne(true)
    setShowModalForm(false)
    if(responseApi?.data?.data?.status === 200 || responseApi?.data?.status === 200) {
      AlertUtility.SuccessAlert({title: responseApi?.data?.data?.message})
    } else {
      AlertUtility.ErrorAlert({title: responseApi?.data?.data?.message || responseApi?.data?.message})
    }
    setFormMounted(false)
    setStepForm(0)
    setFormMasterEvent({...defaultForm})
    try {
      const responseTable = await MasterEventRepo.getListMasterEvent(page, litmit, search)
      setDataTable(responseTable.data.data.content)
      setTotalItem(responseTable.data.data.totalElements)
      let tempCounter= counterForm + 1
      setCounterForm(tempCounter)
      setLoading(false)
    } catch (error) {
      AlertUtility.ErrorAlert({title: "Failed to get all Data master event"})
      setLoading(false)
    }
    
  }

  const openEditMasterEvent = (selectedData) => {
    setFileNameExist(selectedData.image)
    let tempCounter= counterForm + 1
    setCounterForm(tempCounter)
    setFormMounted(false)
    setStepForm(0)
    setFormType("edit")
    setFormMasterEvent(selectedData)
    setShowModalForm(true)
    setDisabledStepOne(false)
  }

  
  return (
    <>
      <div className="container" id="masterEventList">
        <div className="w-[100%] px-[50px] py-[20px]">
          <h4 className="text-[32px] font-bold">Master Event</h4>
        </div>
        <div className="mt-[20px] px-[50px]">
          <div className="flex justify-end">
            <div className="mr-[20px]">
              <Input
                placeholder="Search"
                onChange={onChangeSearch}
                suffix={
                  <SearchOutlined style={{ color: 'rgba(0,0,0,.45)' }} />
                }
              />
            </div>
            <div>
              <Button onClick={() => showModalAddEvent()} type="primary" danger className='mr-1 bg-[#DD0000]' style={{ backgroundColor: '#DD0000' }} >
                Add Master Event
              </Button>
            </div>
          </div>
          <TableEvent isLoading={loading} dataTable={dataTable} selectDelete={selectForDelete} selectEdit={openEditMasterEvent} />
          <div className="w-full flex justify-end my-5 pt-5 pb-10">
            <Pagination current={page} onChange={onChangePage} pageSize={litmit} total={totalItem} />
          </div>
        </div>
      </div>
      <Modal onCancel={refreshForm} open={showModalForm} footer={
        <>
          <div className={stepForm > 0 ? "flex justify-between" : ""}>
            {
              stepForm > 0 ?
              formMounted &&
                (<Button key="back" danger onClick={handleBackStep}>
                  Previous
                </Button>) : <></>
            }

            {
              stepForm < 1 ?
              formMounted && 
              (<Button type="primary" onClick={handleNextStep} style={{ backgroundColor: '#DD0000', color: 'white' }} disabled={disabledStepOne}>
                Next
              </Button>) : 
              formMounted && (
              <Button type="primary" onClick={submitAddMasterEvent} style={{ backgroundColor: '#DD0000' }}>
                Submit
              </Button>)
            }

          </div>
        </>
      }>
        {
          stepForm === 0 || stepForm === 2 ? <FormMasterEvent key={'step1'+counterForm} defaultFormValue={formMasterEvent} refreshForm={showModalForm} getDataMasterEvent={(step, data) => getDataMasterEvent(step, data)} setFileUpload={(file) => setUploadFile(file)} formType={formType} getStateMount={(val) => setFormMounted(val)} /> : <></>
        }
        {
          stepForm === 1 || stepForm === 2? <FormMasterEventTask key={'step2'+counterForm} defaultFormValue={formMasterEvent} getDataMasterEvent={(step, data) => getDataMasterEvent(step, data)} formType={formType} getStateMount={(val) => setFormMounted(val)} /> : <></>
        }

      </Modal>
    </>
  );
};

export default ListMasterEvent;