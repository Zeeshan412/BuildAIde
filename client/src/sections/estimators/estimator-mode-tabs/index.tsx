import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ai, calculator_white, estimator, sparkle_gray } from '@/assets/svg';
import { Button } from "@/components/ui/button";

const EstimatorTabs = ({ setEstimatorMode, estimatorMode }: any
) => {
    return (
        <div className='flex gap-[14px] w-full items-center justify-center mt-[40px] mb-[36px]'>
            <Button onClick={() => { setEstimatorMode('project_estimator') }} className={`${estimatorMode === "project_estimator" ? "bg-royalBlue hover:bg-royalBlue/70" : "bg-lightGray hover:bg-lightGray text-dimGray"} px-[108px] py-[11px]`}><span><img src={estimatorMode === "project_estimator" ? ai : sparkle_gray} alt="" /></span>AI Project Estimator</Button>
            <Button onClick={() => { setEstimatorMode('professional_project_estimator') }} className={`${estimatorMode === "professional_project_estimator" ? "bg-royalBlue hover:bg-royalBlue/70 text-white" : "bg-lightGray text-dimGray hover:bg-lightGray"} px-[108px] py-[11px]`}><span><img src={estimatorMode === "professional_project_estimator" ? calculator_white : estimator} alt="" /></span>Professional Project Estimator</Button>
        </div>
    )
}

export default EstimatorTabs;