import LogoText from '@/components/logo-text'
import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Hammer, House } from 'lucide-react'
import ToolCard from '@/components/home-new/tool-card/tool-card'
import { homeownerTool, professionalTool } from '@/mock-data'

const WhatWeDo = () => {

    return (
        <div className='py-[73px] bg-gray-50 padding-container'>
            <div className='text-center mb-12'>
                <LogoText text='WHAT WE DO' title='' />
                <p className="text-3xl md:text-4xl font-bold text-darkGray max-w-4xl mx-auto">
                    What You Can Do with Build<span className='text-yellow'>AI</span>de
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 mt-[30px]">
                <Tabs defaultValue="professional" className="w-full">
                    <TabsList className="grid w-full p-2 h-[72px] bg-[#F3F4F6] max-w-md mx-auto grid-cols-2 mb-12">
                        <TabsTrigger value="professional" className="text-base h-full font-medium flex rounded-lg items-center gap-2 data-[state=active]:text-royalBlue">
                            <Hammer />
                            Professional Tools
                        </TabsTrigger>
                        <TabsTrigger value="homeowner" className="text-base h-full font-medium flex rounded-lg items-center gap-2 data-[state=active]:text-royalBlue">
                            <House /> Homeowner Tools
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="professional" className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
                            {professionalTool.map((tool, index) => (
                                <ToolCard key={index} tool={tool} />
                            ))}
                        </div>
                    </TabsContent>

                    <TabsContent value="homeowner" className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
                            {homeownerTool.map((tool, index) => (
                                <ToolCard key={index} tool={tool} />
                            ))}
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}

export default WhatWeDo
