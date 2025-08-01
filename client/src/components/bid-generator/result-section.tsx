import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Calendar, CheckCircle, DollarSign, FileText } from 'lucide-react';
import { Badge } from "@/components/ui/badge";

const ResultSection = ({ bidData }: any) => {
    return (
        <div className="space-y-6">
            {bidData && (
                <>
                    {/* Summary */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <CheckCircle className="h-5 w-5 text-green-600" />
                                Bid Summary
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                <p className="font-semibold text-lg">{bidData.topInsight}</p>
                                <div className="flex items-center gap-2">
                                    <DollarSign className="h-5 w-5 text-green-600" />
                                    <span className="text-2xl font-bold text-green-600">
                                        ${bidData.totalBid?.toLocaleString() || bidData.estimatedCost.toLocaleString()}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-600">{bidData.summaryMarkdown || bidData.scopeSummary}</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Line Items */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Cost Breakdown</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                {bidData.lineItems && bidData.lineItems.length > 0 ? (
                                    bidData.lineItems.map((item: any, idx: any) => (
                                        <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                                            <div>
                                                <div className="font-medium">{item.description}</div>
                                                <Badge variant="outline">{item.category}</Badge>
                                            </div>
                                            <span className="font-semibold">${item.amount.toLocaleString()}</span>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-4 text-gray-500">
                                        No line items available
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Payment Schedule */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Calendar className="h-5 w-5" />
                                Payment Schedule
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {bidData.paymentSchedule && bidData.paymentSchedule.length > 0 ? (
                                    bidData.paymentSchedule.map((payment: any, idx: any) => (
                                        <div key={idx} className="flex justify-between items-center p-3 border rounded">
                                            <div>
                                                <div className="font-medium">{payment.milestone}</div>
                                                <div className="text-sm text-gray-600">{payment.dueDate}</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="font-semibold">{payment.amount}</div>
                                                <div className="text-sm text-gray-600">{payment.percentage}%</div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-4 text-gray-500">
                                        No payment schedule available
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Contract Clauses */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Contract Clauses</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2">
                                {bidData.contractClauses && bidData.contractClauses.length > 0 ? (
                                    bidData.contractClauses.map((clause: any, idx: any) => (
                                        <li key={idx} className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-600" />
                                            <span>{clause}</span>
                                        </li>
                                    ))
                                ) : (
                                    <div className="text-center py-4 text-gray-500">
                                        No contract clauses available
                                    </div>
                                )}
                            </ul>
                        </CardContent>
                    </Card>

                    {/* Warnings */}
                    {bidData.warnings && bidData.warnings.length > 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-orange-600">
                                    <AlertTriangle className="h-5 w-5" />
                                    Important Notices
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-2">
                                    {bidData.warnings && bidData.warnings.map((warning: any, idx: any) => (
                                        <li key={idx} className="flex items-start gap-2 text-orange-700">
                                            <AlertTriangle className="h-4 w-4 mt-0.5" />
                                            <span className="text-sm">{warning}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    )}

                    {/* Legal Disclaimer */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Legal Disclaimer</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-gray-600">{bidData.legalDisclaimer}</p>
                        </CardContent>
                    </Card>
                </>
            )}

            {!bidData && (
                <Card>
                    <CardContent className="text-center py-12">
                        <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-600 mb-2">Ready to Generate</h3>
                        <p className="text-gray-500">Fill in the project details to create your professional bid proposal</p>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}

export default ResultSection;