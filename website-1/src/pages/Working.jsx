import assets from "../assets/assets"

const Working = () => {
  return (
    <div className='flex flex-col justify-evenly  w-full h-screen bg-[#EEFFFF] '>
      <div className='flex justify-center items-center w-full bg-red-950 h-75'>

        <h1 className='text-4xl text-center'>Bulit for the Conscious  <br />  Traveler </h1>
      </div>
      <div className='h-175 grid grid-cols-3 content-center pl-17'>
        <div className='h-90 w-100 rounded-2xl  bg-[#C9EF81]'>

          <div className='w-full h-[20%]  flex justify-between p-3'>
            <h4 className="text-2xl font-medium leading-[0.9]
            ">Green <br />Milestones</h4>
            <div>
              <p>(01)</p>
            </div>
          </div>
         
            <div className="pt-2  h-[80%] relative w-full" >
              <img className="rounded-2xl h-full w-full" src={assets.about1} alt="" />
              <p className="absolute bottom-5 text-white bg-white/10 backdrop-blur-2xl left-1/2 -translate-x-1/2 w-[80%] rounded-xl py-2 text-center   z-10">Unlock exclusive achievements as <br /> you lower your atmospheric footprint </p>
          </div>
      </div>
        <div className='h-90 w-100 rounded-2xl relative bg-[#A1DAFF]' >
          <div className="w-full h-20% flex justify-between items-center px-3 py-3">
            <h3 className="text-3xl leading-[0.9] font-medium">Seamless <br /> Tracking</h3>
            <p>(02)</p>
          </div>
          <div className=" text-center p-3 absolute bottom-2">
            <p className="leading-[0.9] font-medium">Automatically log your transit miles <br /> without keeping the screen awake</p>
          </div>
      </div>
        <div className='h-90 w-100 rounded-2xl flex  bg-[#C0D2C1]'>
          {/* left side  */}
          <div className="w-[40%] h-full pl-5 pt-5 ">
            <img src={assets.about2} className="h-[90%] rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.15)] " alt="" />
          </div>
          {/* Right side */}
          <div className="h-full w-[90%]flex">
            <div className="h-[20%] flex justify-between w-[80% \] ">
              <h3 className="leading-[0.9] font-medium text-2xl">PARTNER <br />NETWORK</h3>
              <p>(03)</p>
            </div>
            <div></div>
          </div>
      </div>
      </div>

    </div>
  )
}

export default Working