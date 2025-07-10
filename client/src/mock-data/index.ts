import { ChatInsight, FlipInsight, ScheduleInsight, TrendInsight, Upgrade } from "@/interfaces";

export const predefinedPrompts = [
    {
        icon: "📄",
        text: "Add payment clause to contract",
        prompt: "Write a professional payment clause for construction contracts that protects the contractor while being fair to clients. Include progress payment schedule, terms, and late payment policies."
    },
    {
        icon: "⏳",
        text: "Client delay response template",
        prompt: "Create a professional email template to send to clients when project delays are caused by client decisions or approvals. Maintain professionalism while clearly communicating timeline impacts."
    },
    {
        icon: "📐",
        text: "Ideal profit margin for kitchen remodel?",
        prompt: "What's the ideal profit margin for kitchen remodeling projects? Consider material costs, labor complexity, project timeline, and market positioning for residential contractors."
    },
    {
        icon: "🛠",
        text: "Why is this estimate so high?",
        prompt: "Analyze why a construction estimate might be higher than expected. Consider factors like material costs, labor rates, timeline constraints, site conditions, and market conditions. Provide practical advice on how to communicate value to clients."
    },
    {
        icon: "💬",
        text: "Follow up with a client who hasn't replied to an estimate",
        prompt: "Write a professional follow-up email template for clients who haven't responded to a construction estimate. Strike a balance between being persistent and respectful, and include a call to action."
    },
    {
        icon: "🧑‍🔧",
        text: "What permits do I need for a basement renovation in Maryland?",
        prompt: "List the typical permits required for basement renovations in Maryland. Include building permits, electrical permits, plumbing permits, and any special considerations for basement conversions or finishing work."
    },
    {
        icon: "🔁",
        text: "Write a change order request for additional demo work",
        prompt: "Create a professional change order template for additional demolition work discovered during a project. Include cost justification, timeline impact, and clear language that protects the contractor while being fair to the client."
    },
    {
        icon: "📋",
        text: "Make a punch list for a bathroom remodel",
        prompt: "Generate a comprehensive punch list template for bathroom remodel projects. Include common items that need final touches, quality checks, and items clients typically notice during final walkthrough."
    }
];


export const mockFlipInsights: FlipInsight[] = [
    {
        id: '1',
        propertyAddress: '123 Oak Street, Chicago, IL',
        roiPercentage: 34.5,
        estimatedProfit: 85000,
        status: 'excellent',
        analyzedAt: '2024-01-27T10:30:00Z',
        keyPoints: ['Below market purchase price', 'Strong ARV potential', 'Minimal permit requirements']
    },
    {
        id: '2',
        propertyAddress: '456 Maple Avenue, Evanston, IL',
        roiPercentage: 12.3,
        estimatedProfit: 22000,
        status: 'caution',
        analyzedAt: '2024-01-26T15:45:00Z',
        keyPoints: ['Low margin deal', 'Extended holding costs', 'Competitive market']
    }
];

export const mockScheduleInsights: ScheduleInsight[] = [
    {
        id: '1',
        projectName: 'Kitchen Remodel - Lincoln Park',
        issueType: 'delay',
        description: 'Electrical inspection delayed due to permit backlog',
        impact: '3-day project delay, $450 additional holding costs',
        suggestion: 'Consider expedited permit service for future projects',
        detectedAt: '2024-01-27T09:15:00Z'
    },
    {
        id: '2',
        projectName: 'Bathroom Renovation - Wicker Park',
        issueType: 'optimization',
        description: 'AI detected scheduling conflict between plumbing and flooring',
        impact: 'Potential 2-day delay avoided',
        suggestion: 'Reschedule flooring installation after plumbing inspection',
        detectedAt: '2024-01-26T14:20:00Z'
    }
];

export const mockChatInsights: ChatInsight[] = [
    {
        id: '1',
        question: 'What permits do I need for kitchen renovation?',
        category: 'permits',
        frequency: 23,
        lastAsked: '2024-01-27T11:30:00Z'
    },
    {
        id: '2',
        question: 'Best ROI renovation projects under $15K?',
        category: 'flip',
        frequency: 18,
        lastAsked: '2024-01-27T10:15:00Z'
    },
    {
        id: '3',
        question: 'Current lumber pricing trends?',
        category: 'materials',
        frequency: 15,
        lastAsked: '2024-01-26T16:45:00Z'
    }
];

export const mockTrendInsights: TrendInsight[] = [
    {
        id: '1',
        type: 'pricing',
        title: 'Lumber Prices Rising',
        description: 'Lumber costs up 8% this month, affecting renovation budgets',
        severity: 'medium',
        trend: 'up',
        updatedAt: '2024-01-27T08:00:00Z'
    },
    {
        id: '2',
        type: 'permit',
        title: 'Electrical Permit Delays',
        description: 'Chicago electrical permits taking 15+ days vs normal 7-10 days',
        severity: 'high',
        trend: 'up',
        updatedAt: '2024-01-26T12:00:00Z'
    }
];


export const projectTypes = [
    // Interior Renovations
    { id: 'kitchen-basic', name: 'Kitchen Remodel (Basic)', baseRate: 120, timeline: 6, category: 'Interior Renovations' },
    { id: 'kitchen-midrange', name: 'Kitchen Remodel (Midrange)', baseRate: 150, timeline: 8, category: 'Interior Renovations' },
    { id: 'kitchen-luxury', name: 'Kitchen Remodel (Luxury)', baseRate: 250, timeline: 12, category: 'Interior Renovations' },
    { id: 'bathroom-half', name: 'Half Bathroom Remodel', baseRate: 180, timeline: 4, category: 'Interior Renovations' },
    { id: 'bathroom-full', name: 'Full Bathroom Remodel', baseRate: 200, timeline: 6, category: 'Interior Renovations' },
    { id: 'bathroom-ensuite', name: 'Ensuite Bathroom Remodel', baseRate: 220, timeline: 8, category: 'Interior Renovations' },
    { id: 'full-interior', name: 'Full Interior Renovation', baseRate: 95, timeline: 16, category: 'Interior Renovations' },
    { id: 'basement-finishing', name: 'Basement Finishing', baseRate: 75, timeline: 10, category: 'Interior Renovations' },
    { id: 'basement-apartment', name: 'Basement Apartment', baseRate: 85, timeline: 12, category: 'Interior Renovations' },
    { id: 'attic-conversion', name: 'Attic Conversion', baseRate: 90, timeline: 8, category: 'Interior Renovations' },
    { id: 'garage-conversion', name: 'Garage Conversion', baseRate: 65, timeline: 6, category: 'Interior Renovations' },
    { id: 'home-office', name: 'Home Office Build-Out', baseRate: 80, timeline: 4, category: 'Interior Renovations' },
    { id: 'closet-expansion', name: 'Closet Expansion / Walk-In', baseRate: 45, timeline: 3, category: 'Interior Renovations' },
    { id: 'flooring-hardwood', name: 'Hardwood Flooring', baseRate: 15, timeline: 2, category: 'Interior Renovations' },
    { id: 'flooring-tile', name: 'Tile Flooring', baseRate: 12, timeline: 2, category: 'Interior Renovations' },
    { id: 'flooring-carpet', name: 'Carpet Installation', baseRate: 8, timeline: 1, category: 'Interior Renovations' },
    { id: 'interior-painting', name: 'Interior Painting', baseRate: 3, timeline: 2, category: 'Interior Renovations' },
    { id: 'drywall-repair', name: 'Drywall / Wall Reconfiguration', baseRate: 8, timeline: 3, category: 'Interior Renovations' },

    // Additions & Structural
    { id: 'room-addition', name: 'Room Addition', baseRate: 180, timeline: 14, category: 'Additions & Structural' },
    { id: 'second-story', name: 'Second Story Addition', baseRate: 220, timeline: 20, category: 'Additions & Structural' },
    { id: 'sunroom', name: 'Sunroom / Enclosed Porch', baseRate: 150, timeline: 8, category: 'Additions & Structural' },
    { id: 'adu-construction', name: 'ADU / Guest House Construction', baseRate: 200, timeline: 16, category: 'Additions & Structural' },
    { id: 'wall-removal', name: 'Load-Bearing Wall Removal', baseRate: 125, timeline: 2, category: 'Additions & Structural' },
    { id: 'foundation-repair', name: 'Foundation Repair', baseRate: 85, timeline: 6, category: 'Additions & Structural' },
    { id: 'roof-replacement', name: 'Roof Replacement', baseRate: 12, timeline: 3, category: 'Additions & Structural' },

    // Outdoor & Exterior Projects
    { id: 'deck-build', name: 'Deck / Patio Build', baseRate: 35, timeline: 4, category: 'Outdoor & Exterior' },
    { id: 'fence-installation', name: 'Fence Installation', baseRate: 25, timeline: 2, category: 'Outdoor & Exterior' },
    { id: 'exterior-painting', name: 'Exterior Painting / Siding', baseRate: 4, timeline: 3, category: 'Outdoor & Exterior' },
    { id: 'landscaping', name: 'Landscaping Overhaul', baseRate: 15, timeline: 4, category: 'Outdoor & Exterior' },
    { id: 'driveway', name: 'Driveway / Walkway Resurfacing', baseRate: 8, timeline: 2, category: 'Outdoor & Exterior' },
    { id: 'garage-build', name: 'Garage Build', baseRate: 45, timeline: 8, category: 'Outdoor & Exterior' },
    { id: 'outdoor-kitchen', name: 'Outdoor Kitchen / Firepit', baseRate: 95, timeline: 6, category: 'Outdoor & Exterior' },
    { id: 'pool-installation', name: 'Pool / Hot Tub Installation', baseRate: 165, timeline: 12, category: 'Outdoor & Exterior' },

    // Energy Efficiency & Systems
    { id: 'hvac-replacement', name: 'HVAC System Replacement', baseRate: 25, timeline: 3, category: 'Energy & Systems' },
    { id: 'window-replacement', name: 'Window / Door Replacement', baseRate: 18, timeline: 4, category: 'Energy & Systems' },
    { id: 'solar-installation', name: 'Solar Panel Installation', baseRate: 8, timeline: 2, category: 'Energy & Systems' },
    { id: 'insulation-upgrade', name: 'Insulation Upgrade', baseRate: 5, timeline: 2, category: 'Energy & Systems' },
    { id: 'electrical-upgrade', name: 'Electrical Panel / Rewiring', baseRate: 12, timeline: 4, category: 'Energy & Systems' },
    { id: 'plumbing-upgrade', name: 'Plumbing Upgrade', baseRate: 15, timeline: 6, category: 'Energy & Systems' },
    { id: 'smart-home', name: 'Smart Home System Installation', baseRate: 8, timeline: 3, category: 'Energy & Systems' }
];

export const materialQualities = [
    { id: 'basic', name: 'Basic / Budget-Friendly', multiplier: 0.8, description: 'Good quality, cost-effective choices' },
    { id: 'standard', name: 'Standard / Mid-Range', multiplier: 1.0, description: 'Quality materials, balanced approach' },
    { id: 'premium', name: 'Premium / High-End', multiplier: 1.4, description: 'Top-tier materials and finishes' },
    { id: 'luxury', name: 'Luxury / Custom', multiplier: 1.8, description: 'Custom work and luxury materials' }
];

export const availableUpgrades: Upgrade[] = [
    { id: 'smart-home', name: 'Smart Home Integration', cost: 3500, description: 'Smart lighting, thermostats, and security', category: 'Technology' },
    { id: 'energy-efficient', name: 'Energy Efficiency Package', cost: 5000, description: 'High-efficiency appliances and insulation', category: 'Efficiency' },
    { id: 'premium-fixtures', name: 'Premium Fixtures Upgrade', cost: 2800, description: 'High-end plumbing and electrical fixtures', category: 'Fixtures' },
    { id: 'custom-storage', name: 'Custom Storage Solutions', cost: 4200, description: 'Built-in storage and organization systems', category: 'Storage' },
    { id: 'extended-warranty', name: 'Extended Warranty Package', cost: 1200, description: '5-year extended warranty on materials and labor', category: 'Protection' }
];