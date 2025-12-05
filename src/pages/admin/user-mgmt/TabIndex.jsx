import React, { useState } from 'react'
import ModalInvite from './components/ModalInvite'
import UserManagement from './components/UserManagement'
import UserPending from './components/UserPending'

const TabIndex = () => {

  const [tab, setTab] = useState("user")
  const [show, setShow] = useState(false)


  const closeModal = () => {
    setShow(false)
  }

  return (
    <div className='m-[50px] text-[#4C4C4C] w-full'>
      <div className='text-2xl font-bold mb-6'>User Management</div>
      {/* tab */}
      <div className='flex justify-between items-center mb-8'>
        <div className='flex font-bold w-2/4'>
          <div 
            className={`mr-8 ${tab == 'user' ? 'border-b-2 pb-1 text-[#DD0000] border-[#DD0000]' 
              : 'cursor-pointer'}`}
            onClick={() => setTab("user")}
          >
            User Management
          </div>
          <div 
            className={`${tab == 'pending' ? 'border-b-2 pb-1 text-[#DD0000] border-[#DD0000]' 
            : 'cursor-pointer'}`}
            onClick={() => setTab("pending")}
          >
            Pending
          </div>
        </div>
        { tab == 'user' ? <button 
          className='bg-[#DD0000] text-white w-[200px] py-1 font-bold rounded'
          onClick={() => setShow(true)}
        >
          Invite User
        </button> : ''}
        
      </div>

      {/* table */}
      { tab == 'user' ? <UserManagement /> : <UserPending /> }

      <ModalInvite show={show} closeModal={closeModal} />
    </div>
  )
}

export default TabIndex