'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface CalculatorInputs {
  currentRevenue: number;
  employeeCount: number;
  itBudget: number;
  inefficiencyHours: number;
}

interface ROIResults {
  costSavings: number;
  revenueIncrease: number;
  totalROI: number;
  paybackPeriod: number;
}

interface ROICalculatorProps {
  className?: string;
}

const ROICalculator = ({ className = '' }: ROICalculatorProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [inputs, setInputs] = useState<CalculatorInputs>({
    currentRevenue: 1000000,
    employeeCount: 50,
    itBudget: 100000,
    inefficiencyHours: 10
  });
  const [results, setResults] = useState<ROIResults>({
    costSavings: 0,
    revenueIncrease: 0,
    totalROI: 0,
    paybackPeriod: 0
  });

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      calculateROI();
    }
  }, [inputs, isHydrated]);

  const calculateROI = () => {
    const { currentRevenue, employeeCount, itBudget, inefficiencyHours } = inputs;
    
    // Calculate cost savings (automation reduces operational costs by 20-30%)
    const costSavings = (employeeCount * inefficiencyHours * 52 * 50) + (itBudget * 0.25);
    
    // Calculate revenue increase (efficiency improvements lead to 15-25% revenue growth)
    const revenueIncrease = currentRevenue * 0.20;
    
    // Total ROI calculation
    const totalBenefit = costSavings + revenueIncrease;
    const investment = itBudget * 0.3; // Assuming 30% of IT budget for transformation
    const roi = ((totalBenefit - investment) / investment) * 100;
    
    // Payback period in months
    const paybackPeriod = investment / (totalBenefit / 12);

    setResults({
      costSavings,
      revenueIncrease,
      totalROI: roi,
      paybackPeriod
    });
  };

  const handleInputChange = (field: keyof CalculatorInputs, value: number) => {
    setInputs(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  if (!isHydrated) {
    return (
      <section className={`py-20 bg-muted/30 ${className}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-card border border-border rounded-2xl p-8 animate-pulse">
            <div className="h-8 bg-muted rounded mb-4"></div>
            <div className="h-4 bg-muted rounded mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="space-y-2">
                    <div className="h-4 bg-muted rounded"></div>
                    <div className="h-10 bg-muted rounded"></div>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-16 bg-muted rounded"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-20 bg-muted/30 ${className}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Calculate Your
            <span className="text-brand-gradient"> ROI Potential</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover the financial impact of digital transformation on your business. 
            Get instant insights into potential cost savings and revenue growth.
          </p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-8 shadow-brand">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Input Section */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center">
                <Icon name="CalculatorIcon" size={24} className="text-brand-primary mr-3" />
                Business Metrics
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Annual Revenue (INR)
                  </label>
                  <input
                    type="number"
                    value={inputs.currentRevenue}
                    onChange={(e) => handleInputChange('currentRevenue', Number(e.target.value))}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-300"
                    min="0"
                    step="10000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Number of Employees
                  </label>
                  <input
                    type="number"
                    value={inputs.employeeCount}
                    onChange={(e) => handleInputChange('employeeCount', Number(e.target.value))}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-300"
                    min="1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Annual IT Budget (INR)
                  </label>
                  <input
                    type="number"
                    value={inputs.itBudget}
                    onChange={(e) => handleInputChange('itBudget', Number(e.target.value))}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-300"
                    min="0"
                    step="1000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Weekly Hours Lost to Inefficiency
                  </label>
                  <input
                    type="number"
                    value={inputs.inefficiencyHours}
                    onChange={(e) => handleInputChange('inefficiencyHours', Number(e.target.value))}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-300"
                    min="0"
                    max="40"
                  />
                </div>
              </div>
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center">
                <Icon name="ChartBarIcon" size={24} className="text-brand-primary mr-3" />
                Projected Results
              </h3>

              <div className="homepage-wrapper">
                <div className="homepage-inner" style={{ '--quantity': 4 } as React.CSSProperties}>
                  <div
                    className="homepage-card"
                    style={{
                      '--index': 0,
                      '--color-card': '142, 249, 252'
                    } as React.CSSProperties}
                  >
                    <div className="homepage-img flex flex-col items-center justify-center p-4">
                      <div className="flex items-center justify-between w-full mb-2">
                        <span className="text-sm font-medium text-muted-foreground">Annual Cost Savings</span>
                        <Icon name="TrendingDownIcon" size={16} className="text-success" />
                      </div>
                      <div className="text-2xl font-bold text-success">
                        {formatCurrency(results.costSavings)}
                      </div>
                    </div>
                  </div>
                  <div
                    className="homepage-card"
                    style={{
                      '--index': 1,
                      '--color-card': '142, 252, 204'
                    } as React.CSSProperties}
                  >
                    <div className="homepage-img flex flex-col items-center justify-center p-4">
                      <div className="flex items-center justify-between w-full mb-2">
                        <span className="text-sm font-medium text-muted-foreground">Revenue Increase</span>
                        <Icon name="TrendingUpIcon" size={16} className="text-brand-primary" />
                      </div>
                      <div className="text-2xl font-bold text-brand-primary">
                        {formatCurrency(results.revenueIncrease)}
                      </div>
                    </div>
                  </div>
                  <div
                    className="homepage-card"
                    style={{
                      '--index': 2,
                      '--color-card': '252, 252, 142'
                    } as React.CSSProperties}
                  >
                    <div className="homepage-img flex flex-col items-center justify-center p-4 bg-gradient-to-br from-orange-500 to-yellow-500 text-white">
                      <div className="flex items-center justify-between w-full mb-2">
                        <span className="text-sm font-medium opacity-90">Total ROI</span>
                        <Icon name="StarIcon" size={16} className="text-white" />
                      </div>
                      <div className="text-3xl font-bold">
                        {results.totalROI.toFixed(0)}%
                      </div>
                    </div>
                  </div>
                  <div
                    className="homepage-card"
                    style={{
                      '--index': 3,
                      '--color-card': '252, 208, 142'
                    } as React.CSSProperties}
                  >
                    <div className="homepage-img flex flex-col items-center justify-center p-4">
                      <div className="flex items-center justify-between w-full mb-2">
                        <span className="text-sm font-medium text-muted-foreground">Payback Period</span>
                        <Icon name="ClockIcon" size={16} className="text-warning" />
                      </div>
                      <div className="text-2xl font-bold text-warning">
                        {results.paybackPeriod.toFixed(1)} months
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-brand-primary/10 border border-brand-primary/20 rounded-lg">
                <p className="text-sm text-brand-primary">
                  <Icon name="InformationCircleIcon" size={16} className="inline mr-2" />
                  Results are estimates based on industry averages. Actual results may vary based on implementation scope and business factors.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center border-t border-border pt-8">
            <h4 className="text-xl font-bold text-foreground mb-4">
              Ready to Achieve These Results?
            </h4>
            <p className="text-muted-foreground mb-6">
              Schedule a consultation to discuss your specific transformation roadmap and ROI potential.
            </p>
            <button
              onClick={() => {
                // Generate and download ROI analysis PDF
                const analysisData = {
                  inputs,
                  results,
                  timestamp: new Date().toISOString(),
                  company: 'Your Company'
                };

                const dataStr = JSON.stringify(analysisData, null, 2);
                const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);

                const exportFileDefaultName = `roi-analysis-${new Date().toISOString().split('T')[0]}.json`;

                const linkElement = document.createElement('a');
                linkElement.setAttribute('href', dataUri);
                linkElement.setAttribute('download', exportFileDefaultName);
                linkElement.click();
              }}
              className="bg-brand-gradient text-white px-8 py-3 rounded-lg font-semibold hover:shadow-brand-lg transform hover:scale-105 transition-all duration-300 hover-lift"
            >
              Get Detailed ROI Analysis
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ROICalculator;
