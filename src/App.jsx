import axios from 'axios'
import { useEffect, useState } from 'react'

function App() {
  const [userdata, setUserdata] = useState([])

  const [index, setIndex] = useState(1);

  const getData = async () => {
    const res = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=21`)
    setUserdata(res.data);
  }

  useEffect(function(){
    getData()
  },[index])

  let printUserdata = <h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading....</h3>
  
  if(userdata.length>0){
    printUserdata = userdata.map(function(elem,idx){

      return (
        <div key={idx}>
          <a href={elem.url} target="_blank">
            <div className="h-44 w-44 overflow-hidden rounded-xl">
              <img
                className="h-full w-full  object-cover"
                src={elem.download_url}
                alt="notfound"
              />
            </div>
            <h2 className="font-bold text-lg">{elem.author}</h2>
          </a>
        </div>
      );
    })
  }

  return (
    <>
      <div className="bg-black h-screen overflow-hidden text-white p-4">
        <div className="flex flex-wrap gap-5 py-2 justify-center items-center">
          {printUserdata}
        </div>
        <div className="flex justify-center gap-6 pt-4">
          <button 
          className="bg-amber-400 text-black px-6 py-2 rounded text-xs cursor-pointer active:scale-95"
          onClick={()=>{
            if(index > 1){
              setIndex(index-1)
              setUserdata([])
            }
          }}
          >
            Prev
          </button>
          <h4>page {index}</h4>
          <button 
          className="bg-amber-400 text-black px-6 py-2 rounded text-xs cursor-pointer active:scale-95"
          onClick={()=>{
            setIndex(index+1)
            setUserdata([])
          }}
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}

export default App
