

function Card(props) {
    // console.log(props);
  return (
     <div>
    
      <a href={props.elem.url} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2">
     
      <div className=" h-40 w-44 bg-white  overflow-hidden rounded-xl">
        <img className=" h-full w-full object-cover" src={props.elem.download_url
} alt={props.elem.author}  />
      </div>
      <h2 className="font bold  text-lg">{props.elem.author}</h2>
      </a>
      </div>
  )
}

export default Card