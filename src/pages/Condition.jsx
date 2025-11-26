import React, { useState } from 'react'

const Condition = () => {
    //  const isLoggin = true;
    const [login, setLogin] = useState(false);
    const ex = () => {
        setLogin(true);
    }
  return (
   
    <div>
        {/* { isLoggin ?(<h1 className='text-4xl'>WELCOME USER</h1>)
        :
       ( <h1 className='text-4xl'>PLEASE LOGIN</h1>)} */}

       <button
       onClick={ex}
       className='bg-green-500 px-4 py-2 text-white rounded-lg hover:bg-green-400'>Login</button>
     {login && <h1>WELCOME USER</h1>}
    </div>
  );
};

export default Condition