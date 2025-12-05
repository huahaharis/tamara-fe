import { Table } from 'antd'
import React from 'react'

const TabelContent = ({ dataSource, columns }) => {
  return (
    <div className='custom-table mt-[10px]'>
      <Table dataSource={dataSource} columns={columns} />;
    </div>
  )
}

export default TabelContent