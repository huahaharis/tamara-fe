import React from "react";
import TalentJourney from "./components/TalentJourney";
import TalentBar from "./components/TalentBar";

const DashboardTalent = () => {
    return (
        <>
            <div className="container">
                <div>
                    <TalentBar />
                    <div className="w-[100%] pt-[1rem] p-[50px]">
                        <TalentJourney/>
                    </div>
                </div>
            </div>
        </>
    )
}

export default DashboardTalent;