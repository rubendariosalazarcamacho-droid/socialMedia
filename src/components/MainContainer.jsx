import { dashboardData } from "../../data/data"
import CardOverview from "./CardOverview"
import CardSocialMedia from "./CardSocialMedia"


function MainContainer() {
    const { socialCards } = dashboardData
    const { overviewCards } = dashboardData

    return (
        <div className="flex flex-col gap-6">

        <div className="w-full flex flex-col gap-6 md:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {
                socialCards.map((positionArray) => {

                    return (
                        <CardSocialMedia
                            key={positionArray.platform}
                            datosDeTarjeta={positionArray}
                        />
                    )

                })               

            }

        </div>

        <div><h2 className="text-xl font-bold">Overview-Today</h2></div>
        <div className="flex flex-col gap-6 md:grid grid-cols-2 lg:grid-cols-3  xl:grid-cols-4">
            {
                 overviewCards.map((positionArray) => {
                    console.log(positionArray.platform + positionArray.metric)
                    return(
                        <CardOverview
                        key={positionArray.platform + positionArray.metric}
                        overView={positionArray}
                        />

                    )
                })

            }           

        </div>        
        
        </div>
        
    )
}
export default MainContainer