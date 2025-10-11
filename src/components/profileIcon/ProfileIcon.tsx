import { IUser } from "@/constants/types";


function ProfileIcon({user}:{user:IUser}) {
    
    return (
    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-300">
      <img 
        src={user.image} 
        alt={user.name} 
        className="w-full h-full object-cover"
      />
    </div>
  )
}

export default ProfileIcon
