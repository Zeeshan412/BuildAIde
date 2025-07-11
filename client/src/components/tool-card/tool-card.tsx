// components/ToolCard.tsx
import { Card } from "@/components/ui/card";
import { Link } from "wouter";

export const ToolCard = ({ href, Icon, className, title, description, badgeText, cardClass }: any) => (
    <Link href={href}>
        <Card
            className={`bg-white  auto-rows-fr dark:bg-slate-700  p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border-l-4 ${cardClass} cursor-pointer`}
        >
            <div className="flex  items-center mb-3">
                <Icon className={className} />
                <h4 className="text-lg font-semibold text-slate-900 dark:text-white ml-3">{title}</h4>
                {badgeText && (
                    <span className="ml-2 bg-green-100 text-green-800 text-xs rounded px-2 py-0.5">{badgeText}</span>
                )}
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300">{description}</p>
        </Card>
    </Link>
);
