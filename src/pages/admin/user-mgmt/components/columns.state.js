export const COLUMNS_MANAGEMENT = [
  {
    title: '',
    dataIndex: 'image',
    width: 70,
    key: 'image',
    render: () => ( 
      <img 
        src="/assets/images/user.svg" 
        className="w-[50px] h-[50px] rounded-full" 
      /> 
    )
  },
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Email',
    dataIndex: 'email',
    key: 'email',
  },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'status',
    render: (v) => (
      <>
        { v.toLowerCase() == "active" 
          ? <div className="w-[76px] text-center rounded bg-[#D4FDD1] text-[#4BB543]">{ v }</div> 
          : <div className="w-[76px] text-center rounded bg-[#FFCFCF] text-[#DD0000]">{ v }</div> 
        }
      </>
    )
  },
  {
    title: 'Role',
    dataIndex: 'role',
    key: 'role',
  },
  {
    title: 'Action',
    dataIndex: 'action',
    key: 'action',
  },
];

export const COLUMNS_PENDING = [
  {
    title: '',
    dataIndex: 'image',
    width: 70,
    key: 'image',
    render: () => ( 
        <img 
          src="/assets/images/user.svg" 
          className="w-[50px] h-[50px] rounded-full" 
        /> 
      )
  },
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Email',
    dataIndex: 'email',
    key: 'email',
  },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'status',
    render: (v) => (
      <>
        { v.toLowerCase() == "invited" 
          ? <div className="rounded text-[#4BB543]">{ v }</div> 
          : <div className="rounded text-[#FFAE10]">{ v }</div> 
        }
      </>
    )
  },
  {
    title: '',
    dataIndex: 'action',
    key: 'action',
  },
];

export const roleOptions = [
  {
    value: 1,
    label: "Admin",
  },
  {
    value: 2,
    label: "User",
  },
]

export const defaultTalent = {
  name: '',
  email: '',
  role: 1,
  status: false,
  id: null
}