function CardOverview ({overView}){
    
    return (

        <div className="flex flex-col bg-gray-50 justify-center gap-[25px] p-[25px] rounded-[10px] ">
            <div className="flex justify-between">
                <p className="text-[14px] font-medium text-gray-500">{overView.metric}</p>
                <img src={overView.icon} alt="" />
            </div>
            <div className="flex justify-between">
                <p className="text-4xl font-bold w-[50%]">{overView.value}</p>
                <div className="flex gap-1 w-[50%]  items-center justify-end">
                    <img className="w-[6px h-[6px]" src={overView.change.isPositive ? "/images/icon-up.svg" : "/images/icon-down.svg"} alt=""/>
                    <p className={`flex gap-1 justify-center items-center ${overView.change.isPositive ? "text-green-400" : "text-red-400"}`}><span>{overView.change.percentage}</span> %</p>
                </div>
            </div>
        </div>
    )
}
export default CardOverview