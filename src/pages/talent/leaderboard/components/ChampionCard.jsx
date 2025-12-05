import React from 'react'

const UserChamp = ({champ, idx}) => {
  return (
    <div className={`flex flex-col items-center justify-center  ${champ.order !== 2 ? 'mt-6' : ''} `}>
      <div className={`text-white mb-2 ${idx === 1 ? 'hidden' : ''} `}>
        { champ.rank }
      </div>
      <div className='relative w-[140px] h-[140px]'>
        <img src="/assets/images/splash.png" width={150} className={` ${idx === 1 ? 'block' : 'hidden'} absolute top-[-10px]`} />
        <div className="rounded-full w-[100px] h-[100px] border-4 border-white border-opacity-[.3] mb-2 m-auto scale-90 z-20">
          <img src="/assets/images/user.svg" alt="user"/>
        </div>
        <img src="/assets/images/crown-leaderboard.png" alt="" style={{ width: '60px', height: "60px"}} className={` ${idx === 1 ? 'block' : 'hidden'} absolute top-[-16px] right-0 z-10`} />
      </div>
      <div className='mb-1 text-white font-bold text-lg'>
        { champ.fullName }
      </div>
      <div className='mb-1 text-white text-sm'>
        { champ.role || "-" }
      </div>
      <div className='mb-1 flex items-center'>
        <div className='w-[29px] h-[29px] bg-[#D0CBFF] rounded-full flex items-center justify-center mr-2'>
          <span className='text-[#4F40F4] text-sm font-semibold'>XP</span>
        </div>
        <div className='text-white'>
          { champ.totalXp }
        </div>
      </div>
    </div>
  )
}

const ChampionCard = ({ dataChampions }) => {

  return (
    <div className='bg-[#E53737] h-[335px] w-full rounded-b-3xl pt-8'>
      <div className='flex justify-evenly'>
        { 
          dataChampions && dataChampions.map((champ, idx) => {
            return (
              <UserChamp
                key={champ.id}
                champ={champ}
                idx={idx}
              />
            )        
          })
        }
      </div>
    </div>
  )
}

export default ChampionCard