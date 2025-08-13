import express from 'express';
import { propertyRoutes } from "./property/property.route.js";
import { projectsRoute } from './projects/projects.route.js';
import { renovationRoute } from './ai-renovation/AiRenovation.route.js';
import { costEngineRoute } from './cost-engine/costEngine.route.js';
import { projectInsightsRoute } from './project-insights/projectInsights.route.js';
import { AiRoute } from './ai/ai.route.js';
import { expenseRoutes } from './expense/expense.route.js';
import { utilityRoutes } from './utility/utility.route.js';
import { benchMarketingRoute } from './bench-marketing/benchMarketing.route.js';
import { flipRoutes } from './flip/flip.route.js';
import { scheduleRoutes } from './schedule/schedule.route.js';
import { portfolioRoute } from './portfolio/portfolio.route.js';
import { contractorRoute } from './contractor/contractor.route.js';
import { feedbackRoute } from './feedback/feedback.route.js';
import materialRoutes from './material/material.route.js';
import { testRoute } from './test/test.route.js';
import authRoutes from './auth/auth.routes.js';

const router = express.Router();

const defaultRouter = [
    {
        path: '/',
        route: propertyRoutes
    }, {
        path: '/',
        route: projectsRoute
    }, {
        path: '/',
        route: renovationRoute
    }, {
        path: '/',
        route: costEngineRoute
    }, {
        path: '/',
        route: projectInsightsRoute
    },
    {
        path: '/',
        route: AiRoute
    }, {
        path: '/',
        route: expenseRoutes
    }, {
        path: '/',
        route: utilityRoutes
    }, {
        path: '/',
        route: benchMarketingRoute
    }, {
        path: '/',
        route: flipRoutes
    }, {
        path: '/schedule',
        route: scheduleRoutes
    }, {
        path: '/',
        route: portfolioRoute
    }, {
        path: '/',
        route: contractorRoute
    }, {
        path: '/',
        route: feedbackRoute
    }, {
        path: '/',
        route: materialRoutes
    }, {
        path: '/auth',
        route: authRoutes
    }, 
];


defaultRouter.forEach(({ path, route }) => {
    router.use(path, route);
});
export { router };