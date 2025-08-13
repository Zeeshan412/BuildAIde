import React from 'react'
import { Badge } from "@/components/ui/badge"
import { Link } from 'wouter'

const ToolCard = ({ tool }: any) => {
    const IconComponent = tool.icon

    return (
        <Link
            href={tool.link}
            className="bg-white rounded-[24px] p-6  w-full max-w-[382px] mx-auto shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-md"
        >            <div className="flex items-start justify-between mb-4">
                <div className="w-16 h-16 bg-blue-50 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-royalBlue" />
                </div>
                {tool.isNew && (
                    <Badge className="bg-yellow text-darkGray text-[10px] font-semibold px-2 py-1">
                        NEW
                    </Badge>
                )}
            </div>
            <h3 className="text-lg font-semibold text-darkGray mb-[10px]">
                {tool.title}
            </h3>
            <p className="text-sm text-dimGray leading-relaxed">
                {tool.description}
            </p>
        </Link>
    )
}


export default ToolCard