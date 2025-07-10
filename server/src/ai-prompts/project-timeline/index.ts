import { ProjectInput } from "@server/types/types-for-prompts"

export const projectTimelinePromp = ({ projectType, size, startDate, tasksToUse }: ProjectInput) => {
    return `Create a realistic construction timeline for this project:

Project: ${projectType}
Size: ${size}
Start Date: ${startDate}
Major Tasks: ${tasksToUse.join(', ')
        }

Provide comprehensive timeline analysis including:
            1. Task durations (support hours, days, weeks - adapt to project scale)
        2. Sequential task ordering with proper dependencies
        3. Start and end periods for each task
4. Task categories(structural, mechanical, finishing, etc.)
        5. Critical path identification
        6. Total project duration
        7. Project completion date
        8. Timeline optimization recommendations

For small projects(under 1 week), use hours.For medium projects, use days or weeks.For large projects, use weeks or months.

Return JSON with this structure:
        {
            "timeline": [{ "task": string, "duration": number, "durationUnit": string, "startPeriod": number, "endPeriod": number, "category": string, "dependencies": [string], "criticalPath": boolean }],
                "totalDuration": number,
                    "totalDurationUnit": string,
                        "projectEndDate": string,
                            "criticalPathTasks": [string],
                                "recommendations": [string]
        } `
}