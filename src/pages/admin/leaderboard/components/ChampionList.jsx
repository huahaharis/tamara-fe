import { Card, Input } from 'antd'
import React, { useEffect, useState } from 'react'

const ListChamp = ({champ, idx}) => {
  return (
    <Card className='mb-4 shadow'>
      <div className="flex items-center">
        {/* index */}
        <div className='ms-6 me-10'>
          { idx + 4 }
        </div>
        {/* name */}
        <div className="grow">
          <div className="flex items-center">
            <div className="w-[64px] h-[64px] text-center bg-[#E53737] border-[3px] rounded-full border-[#fff] shadow-lg items-center flex justify-center mr-6">
              <div className="text-3xl font-bold text-white">
                { champ.fullName[0].toUpperCase() }
              </div>
            </div>
            <div>
              <div className="font-semibold text-[#4c4c4c]">
                {champ.fullName}
              </div>
              <div className="text-sm text-[#a8a8a8]">{champ.role || ""}</div>
            </div>
          </div>
        </div>
        {/* xp */}
        <div className="mr-6 flex items-center">
          <div className="w-[35px] h-[35px] rounded-full bg-[#D0CBFF] text-[#4F40F4] font-bold items-center flex justify-center mr-2 text-sm">
            XP
          </div>
          <div className="text-[#4C4C4C] font-bold">{champ.totalXp}</div>
        </div>
      </div>
    </Card>
  )
}

const ChampionList = ({dataTalents}) => {

  const [resultData, setResultData] = useState([])
  const [search, setSearch] = useState("")


  useEffect(() => {
    setResultData(dataTalents)
  }, [dataTalents])

  useEffect(() => {
    const results = dataTalents.filter(talent => {
      return talent.fullName.toLowerCase().includes(search.toLowerCase())
    })
    setResultData(results)
  }, [search])
  
  
  return (
    <div className='mt-6 pb-6 px-[50px]'>
      <div className='mb-4 flex justify-between'>
        <div className='font-bold'>Leaderboard</div>
        <div>
          <Input
            placeholder="Enter your username"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            suffix={ <img src='/assets/icons/search-icon.svg' className='cursor-pointer' /> }
          />
        </div>
      </div>
      <div className='max-h-[500px] overflow-auto'>
        {
          resultData && resultData.map((champ, idx) => {
            return (
              <ListChamp
                key={champ.id}
                champ={champ}
                idx={idx}
              />
            )
          })
        }
        {
          resultData.length == 0 ? <Card className='shadow mb-2'>
            <div className='text-center text-red-500 font-bold'>Data tidak ditemukan.</div>
          </Card> : <></>
        }
      </div>
    </div>
  )
}

export default ChampionList