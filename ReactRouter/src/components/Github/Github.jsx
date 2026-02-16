import { useEffect, useState } from "react"
import { useLoaderData } from "react-router-dom"

export default function Github(){
    const data= useLoaderData()
    // const [data,setData]= useState([])
    // useEffect(()=>{
    //     fetch('https://api.github.com/users/prajdhruv66')
    //     .then(response=>response.json())
    //     .then(data=>{
    //         console.log(data);
    //         setData(data)
    //     })
    // })

    return(
        <div className="text-center m-10 p-4 bg-blue-300 text-black-700">
            Github Followers: {data.followers}
        </div>

    )
}

// This will start fetching response as soon as cursor moves to Github button/link
export const githubInfoLoader=async ()=>{
    const response=await fetch('https://api.github.com/users/prajdhruv66')
    return response.json();
}