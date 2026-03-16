import { dashboardData } from "../../data/data"

function Header (){
    const {title, totalFollowers} = dashboardData.header
    return (

        <div>
            <h1 className="text-2xl font-bold">{title}</h1>
            <p className="text-[14px] font-medium text-gray-500">Total Followers: {totalFollowers.toLocaleString()}</p>

        </div>
    )
}
export default Header