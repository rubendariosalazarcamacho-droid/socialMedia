

function CardSocialMedia ({datosDeTarjeta}){
    
    return (

        <div className="flex flex-col bg-gray-50 justify-center items-center gap-[25px] pb-[25px] rounded-[10px] overflow-hidden">
            <div className={`w-full h-1.5 ${datosDeTarjeta.platform ==="instagram" ? "bg-gradient-to-r from-[#fdc468] via-[#ee867c] to-[#df4996]" : datosDeTarjeta.platform==="youtube" ? "bg-[#c4032a]" : datosDeTarjeta.platform=== "twitter" ? "bg-[#1ca0f2]" : "bg-[#198ff5]"} `}></div>
            <div className="flex justify-center items-center gap-2">
                <img src={datosDeTarjeta.icon} alt={datosDeTarjeta.platform} />
                <p className="text-xs font-bold text-gray-500">{datosDeTarjeta.username}</p>
            </div>
            <h2 className="text-5xl font-bold">{datosDeTarjeta.count}</h2>
            <p className="mt-[-20px] font-normal tracking-[5px] text-gray-400 text-xs">{datosDeTarjeta.label.toUpperCase()}</p>
            <div className="flex justify-center items-center">
                <img src={datosDeTarjeta.change.isPositive ? "/images/icon-up.svg" : "/images/icon-down.svg"} alt=""/> <p className={datosDeTarjeta.change.isPositive ? "text-green-400" : "text-red-400"}><span>{datosDeTarjeta.change.value}</span> Today</p>

            </div>
            
        </div>
    )
}
export default CardSocialMedia