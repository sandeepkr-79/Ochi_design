import React from 'react'

function Designby() {
  return (
   <footer className='flex justify-center items-center text-3xl font-bold w-full max-h-full  pb-8' style={{ textAlign: 'center', color: '#888', marginTop: '20px' }}>
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        style={{ verticalAlign: 'middle', marginRight: '4px' }}
      >
        <path
          fill="#2563eb"
          d="M2 17l4.35-1.45a8.5 8.5 0 0 1 8.1-8.1L17 2l-5.45 2.55A8.5 8.5 0 0 1 3.45 13.65L2 17z"
        />
        <circle fill="#2563eb" cx="14" cy="6" r="2" />
      </svg>
      Designed and Developed by <b>@S.sandeep_</b>
      <img
        src="https://www.svgrepo.com/show/530572/accelerate.svg"
        alt="Expense Icon"
        width="22"
        height="22"
        style={{ verticalAlign: 'middle', marginRight: '6px' }}
      />
    </footer>
  )
}

export default Designby
