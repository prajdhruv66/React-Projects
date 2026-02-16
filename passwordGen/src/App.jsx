import {useState, useCallback, useEffect, useRef} from 'react'

function App() {

  const [len,setLen]=useState(8);
  const [num,setNum]=useState(false);
  const [specialChar,setSpecialChar]=useState(false);
  const [pass,setPass]=useState("")

  // why setPass not pass: because it will gen pass into infinite loop(when we gen pass it will change state which will make useCallback run and regenerate pass and so on...)
  // Optimized way to run block whenever specified field changed(stores things in cache memory)
  const passwordGen=useCallback(()=>{
    let str='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
    if(num) str+='1234567890'
    if(specialChar) str+='!@#$%^&*_+=`~'

    let password=''
    for(let i=1;i<=len;i++){
      const charIndx= Math.floor((Math.random()*(str.length))+1)
      password+=str.charAt(charIndx)
    }
    setPass(password)
  },[len,num,specialChar,setPass])

  // whenever specified field is changed(or rerender) it is called.
  useEffect(()=>{
    passwordGen()
    const copybutton=document.querySelector('button')
    copybutton.style.backgroundColor='blue'
  },
  [len,num,specialChar,passwordGen])
  
  // It is used to take reference of some component
  const passRef= useRef(null)

  // used to add function into cache that prevents re-render if function is not changed.
  // lets you cache a function definition before passing it down to an optimized component.
  const copy= useCallback(()=>{
    const copybutton=document.querySelector('button')
    copybutton.style.backgroundColor='red'
    passRef.current?.select();
    window.navigator.clipboard.writeText(pass)
  },[pass])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 bg-gray-800 text-orange-500'>
         <h1 className='text-white text-center'>Password Generator</h1><br/>
          <div className='flex rounded-lg overflow-hidden mb-4 py-5 '>
          <input
            type='text'
            value={pass}
            className='w-full py-2 px-7 text-gray-700 bg-white rounded-lg'
            placeholder='Password'
            readOnly  
            ref={passRef}
          />
          <button
          className='outline-none px-3 py-0.5 shrink-0 text-white rounded-xl mx-2'
          style={{backgroundColor:' blue'}}
          onClick={copy}
          >copy</button>
        </div>
        <div className='flex text-sm gap-x-2 py-4'>
          <div className='flex items-center gap-x-1'>
            <input type="range" 
            min={8}
            max={100}
            value={len}
            className='cursor-pointer'
            onChange={(e)=>{setLen(e.target.value)}}
            />
            <label>Length: {len} </label>
          </div>
          <div className='flex item-center gap-x-1'>
            <input
            type='checkbox'
            defaultChecked={num}
            id='numberInput'
             // if setNum(num): it will not undo pass-gen with num on re-clicking checkbox as checkbox will not reset
            onChange={()=>{setNum((prev)=>!prev)}}
            />
            <label htmlFor='numberInput'>Numbers</label>
          </div>
          <div className='flex item-center gap-x-1'>
            <input
            type='checkbox'
            id='SpecialCharacter'
            onChange={()=>{setSpecialChar((specialChar)=>(!specialChar))}}
            defaultChecked={specialChar}
            />
            <label htmlFor='SpecialCharacter'>Special Character</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
