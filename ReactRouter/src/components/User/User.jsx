import { useParams } from "react-router-dom"

export default function User(){
    // Destructure the object to get the string value
    const { userid } = useParams() 
    
    return(
        <div className="m-4 text-black-800">
            <div className="mx-150 my-5 px-10 py-2 rounded-xl bg-blue-500 text-center justify-center ">
                User: {userid}
            </div>
        </div>
    )
}