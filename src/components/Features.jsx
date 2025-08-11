import React from "react";

function Features() {
  return (
    <div className=" relative w-full  py-20 bg-zinc-500">
      <div className="w-full px-20 border-b-[1px] border-zinc-800 pb-20">
        <h1 className='text-8xl font-["Neue_Montreal"] tracking-tight text-black'>
          Featured projects
        </h1>
      </div>

      <div className="w-full flex items-center justify-center  ">
        <div className="w-full flex items-center justify-center px-20 gap-5">
          <div className=" w-3 h-3 bg-black rounded-full   "></div>
          <div className="w-full py-16 text-black">SALIENCE LABS</div>
        </div>
        <div className="w-full flex items-center justify-center px-20 gap-5">
          <div className=" w-3 h-3 bg-black rounded-full"></div>
          <div className="w-full  text-black">SOMA</div>
        </div>
      </div>

      <div className="px-20">
        <div className="cards w-full flex gap-10 mt-10">
          <div className="cardcontainer w-1/2 h-[75vh]">
            <div className=" card w-full h-full rounded-xl overflow-hidden">
              <img
                className="w-full h-full bg-cover"
                src="https://ochi.design/wp-content/uploads/2025/02/Fyde_Front-1-1326x1101.png"
                alt=""
              />
            </div>
          </div>
          <div className="cardcontainer w-1/2 h-[75vh]">
            <div className=" card w-full h-full rounded-xl overflow-hidden">
              <img
                className="w-full h-full bg-cover"
                src="https://ochi.design/wp-content/uploads/2022/06/Frame-3898-1-1326x1101.jpg"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Features;
