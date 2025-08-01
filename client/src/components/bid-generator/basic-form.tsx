import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const BasicForm = ({ formData, handleInputChange, generateBid, isGenerating }: any) => {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Basic Bid Information
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <Label htmlFor="clientName">Client Name *</Label>
                        <Input
                            id="clientName"
                            value={formData.clientName}
                            onChange={(e) => handleInputChange("clientName", e.target.value)}
                            placeholder="John Doe"
                        />
                    </div>
                    <div>
                        <Label htmlFor="projectTitle">Project Title *</Label>
                        <Input
                            id="projectTitle"
                            value={formData.projectTitle}
                            onChange={(e) => handleInputChange("projectTitle", e.target.value)}
                            placeholder="Full Kitchen Remodel"
                        />
                    </div>
                </div>

                <div>
                    <Label htmlFor="location">Location *</Label>
                    <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => handleInputChange("location", e.target.value)}
                        placeholder="Austin, TX"
                    />
                </div>

                <div>
                    <Label htmlFor="projectScope">Project Scope *</Label>
                    <Textarea
                        id="projectScope"
                        value={formData.projectScope}
                        onChange={(e) => handleInputChange("projectScope", e.target.value)}
                        placeholder="Demolition, plumbing reroute, electrical, cabinetry, countertops, and appliances"
                        rows={3}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <Label htmlFor="estimatedCost">Estimated Cost ($) *</Label>
                        <Input
                            id="estimatedCost"
                            type="number"
                            value={formData.estimatedCost}
                            onChange={(e) => handleInputChange("estimatedCost", e.target.value)}
                            placeholder="46000"
                        />
                    </div>
                    <div>
                        <Label htmlFor="timelineEstimate">Timeline Estimate *</Label>
                        <Input
                            id="timelineEstimate"
                            value={formData.timelineEstimate}
                            onChange={(e) => handleInputChange("timelineEstimate", e.target.value)}
                            placeholder="e.g., 48 hours, 6 weeks, 3 months"
                        />
                        <div className="text-xs text-gray-500 mt-1">
                            Enter timeline in hours, weeks, months, or specific timeframe
                        </div>
                    </div>
                </div>

                <div>
                    <Label>Payment Structure</Label>
                    <div className="grid grid-cols-3 gap-3">
                        <div>
                            <Label htmlFor="upfrontPercent" className="text-sm text-gray-600">% Upfront</Label>
                            <Input
                                id="upfrontPercent"
                                type="number"
                                min="0"
                                max="100"
                                value={formData.upfrontPercent}
                                onChange={(e) => handleInputChange("upfrontPercent", e.target.value)}
                                placeholder="25"
                            />
                        </div>
                        <div>
                            <Label htmlFor="midProjectPercent" className="text-sm text-gray-600">% Mid-Project</Label>
                            <Input
                                id="midProjectPercent"
                                type="number"
                                min="0"
                                max="100"
                                value={formData.midProjectPercent}
                                onChange={(e) => handleInputChange("midProjectPercent", e.target.value)}
                                placeholder="50"
                            />
                        </div>
                        <div>
                            <Label htmlFor="completionPercent" className="text-sm text-gray-600">% Upon Completion</Label>
                            <Input
                                id="completionPercent"
                                type="number"
                                min="0"
                                max="100"
                                value={formData.completionPercent}
                                onChange={(e) => handleInputChange("completionPercent", e.target.value)}
                                placeholder="25"
                            />
                        </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                        Total: {parseInt(formData.upfrontPercent || "0") + parseInt(formData.midProjectPercent || "0") + parseInt(formData.completionPercent || "0")}%
                    </p>
                </div>

                <div>
                    <Label htmlFor="legalLanguagePreference">Legal Language Style</Label>
                    <Select
                        value={formData.legalLanguagePreference}
                        onValueChange={(value) => handleInputChange("legalLanguagePreference", value)}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Select language style" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="formal">Formal (Traditional contract language)</SelectItem>
                            <SelectItem value="casual">Casual (Friendly, approachable tone)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <Button
                    onClick={generateBid}
                    disabled={isGenerating}
                    className="w-full"
                >
                    {isGenerating ? "Generating Bid..." : "Generate Professional Bid"}
                </Button>
            </CardContent>
        </Card>
    )
}

export default BasicForm;