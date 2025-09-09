export default function UserProfile({params}:any){
    return(
        <div className="flex items-center gap-2 mt-5">
            <h2 className="">User: </h2>
            <p className="bg-orange-500 p-2 rounded-sm ">{params.id}</p>
        </div>
    )
}