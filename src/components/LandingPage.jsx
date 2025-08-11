import React from "react";
import { motion } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";
function LandingPage() {
  return (
    <div  className="w-full h-screen bg-zinc-900 pt-1">
      <div className="textstructure mt-52 px-20">
        {/* <div className='masker'>
              <h1 className='uppercase text-9xl leading-[5.5vw] tracking-tighter font-semibold font-["Founders Grotesk"]'> We Create</h1>
        </div>
      <div className='masker'>
              <h1 className='uppercase text-9xl leading-[5.5vw] tracking-tighter font-semibold font-["Founders Grotesk"]'>eye-opening</h1>
        </div>
        <div className='masker'>
              <h1 className='uppercase text-9xl leading-[5.5vw] tracking-tighter font-semibold font-["Founders Grotesk"]'>presentations</h1>
        </div> */}
        {/* or */}
        {["we create", "  eye opening", "presentations"].map((item, index) => {
          return (
            <div className="masker">
              <div className="w-full flex items-baseline">
                {index === 1 && (
                  <motion.div
                   initial={{width:0}}
                    animate={{width:"8vw"}} 
                    transition={{ease:[0.76,0,0.24,1],duration:1}}
                    className=" mr-5 w-[8vw] rounded-md h-[5vw] -top[1.1vw] relative -top[1vw] bg-green-500"></motion.div>
                )}
                <h1 className='uppercase text-[7.5vw] leading-[6.5vw] tracking-tighter font-semibold font-["Founders Grotesk"]'>
                  {item}
                </h1>
              </div>
            </div>
          );
        })}
      </div>
      <div className="border-t-[1px] border-zinc-800 mt-48 flex justify-between items-center py-5 px-5">
        {[
          "For public and private companies",
          "From the first pitch to IPO",
        ].map((item, index) => (
          <p className="text-md 'font-light' tracking-tighter font-[Founders_Grotesk_X_Condensed] leading-none">
            {item}
          </p>
        ))}
        <div className="start flex items-center gap-5">
          <div className="px-4 py-2 border-[2px] border-zinc-500 font-light text-md uppercase rounded-full">
            start the project{" "}
          </div>
          <div className="w-10 h-10 flex items-center justify-center border-[2px] border-zinc-500 font-light  rounded-full">
            <span className="rotate[123deg]">
              <FaArrowUp />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
