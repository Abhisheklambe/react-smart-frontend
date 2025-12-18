import { useState ,useEffect } from "react";
import axios from "axios";
import Card from "./compents/Card.jsx";
import "./App.css";

function App() {
  const [userData, setUserData] = useState([]); // ✅ INSIDE component
  const[index,setIndex]= useState(1);

  const getdata = async () => {
    try {
      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=20`
      );
      setUserData(response.data);
      console.log(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getdata();
  }, [index]);

   let printUserData =<h3 className=" text-gray-400 text-xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  font-semibold">loading</h3>;
   if(userData.length>0){
    printUserData= userData.map(function(elem,idx){
      return<>
      <Card elem={elem} key={idx}/>
      
      </>
      
    })
    }

  return (
    <>
      <div className="bg-black overflow-auto h-screen p-4 text-white">
        <button
        disabled={userData.length >-1? false : true}
          onClick={getdata}
          className="bg-green-600 active:scale-95 mb-3 px-5 py-2 rounded text-white"
        >
          get data
        </button>

       

        {/* Optional: show images */}
        <div className="flex h-[82%] flex-wrap gap-4 py-2">
          {/* {userData.map((img ,id) => (
            <img
              key={id}
              src={img.download_url}
              alt={img.author}
              className="rounded"
            />
          ))} */}
          {printUserData}
          
        </div>
      </div>
      <div className="flex justify-center  gap-6 items-center p-4 ">
        <button className="bg-amber-400  text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold" 
        style={{opacity: index ==1 ? 0.5 :1}}
        onClick={()=>{setIndex(index-1) ;setUserData([])}
        }>prev</button>
        <h1 ></h1>
        <button className="bg-amber-400  text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold"
         onClick={()=>{setIndex(index+1);
         setUserData([])}}>next</button>
      </div>
    </>
  );
}

export default App;
