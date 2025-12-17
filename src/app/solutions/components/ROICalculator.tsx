'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface ROICalculatorProps {
  isOpen: boolean;
  onClose: () => void;
  solutionTitle: string;
}

interface CalculatorInputs {
  currentCosts: number;
  teamSize: number;
  timeSpent: number;
  errorRate: number;
}

const ROICalculator = ({ isOpen, onClose, solutionTitle }: ROICalculatorProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [inputs, setInputs] = useState<CalculatorInputs>({
    currentCosts: 50000,
    teamSize: 10,
    timeSpent: 40,
    errorRate: 15
  });

  const [results, setResults] = useState({
    monthlySavings: 0,
    annualSavings: 0,
    roi: 0,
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
    const { currentCosts, teamSize, timeSpent, errorRate } = inputs;
    
    // Mock ROI calculation logic
    const efficiencyGain = 0.35; // 35% efficiency improvement
    const errorReduction = 0.8; // 80% error reduction
    const costPerEmployee = currentCosts / teamSize;
    
    const timeSavings = (timeSpent * efficiencyGain) / 100;
    const errorCostSavings = (currentCosts * errorRate * errorReduction) / 100;
    const monthlySavings = (timeSavings * costPerEmployee) + errorCostSavings;
    const annualSavings = monthlySavings * 12;
    const implementationCost = 25000; // Mock implementation cost
    
    const roi = ((annualSavings - implementationCost) / implementationCost) * 100;
    const paybackPeriod = implementationCost / monthlySavings;

    setResults({
      monthlySavings: Math.round(monthlySavings),
      annualSavings: Math.round(annualSavings),
      roi: Math.round(roi),
      paybackPeriod: Math.round(paybackPeriod * 10) / 10
    });
  };

  const handleInputChange = (field: keyof CalculatorInputs, value: number) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  if (!isHydrated) {
    return null;
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">ROI Calculator</h2>
              <p className="text-muted-foreground mt-1">Calculate potential returns for {solutionTitle}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-lg transition-colors duration-300"
            >
              <Icon name="XMarkIcon" size={24} className="text-muted-foreground" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Current Situation</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Annual IT Costs ($)
                  </label>
                  <input
                    type="number"
                    value={inputs.currentCosts}
                    onChange={(e) => handleInputChange('currentCosts', Number(e.target.value))}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:ring-2 focus:ring-brand-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Team Size
                  </label>
                  <input
                    type="number"
                    value={inputs.teamSize}
                    onChange={(e) => handleInputChange('teamSize', Number(e.target.value))}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:ring-2 focus:ring-brand-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Hours/Week on Manual Tasks
                  </label>
                  <input
                    type="number"
                    value={inputs.timeSpent}
                    onChange={(e) => handleInputChange('timeSpent', Number(e.target.value))}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:ring-2 focus:ring-brand-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Error Rate (%)
                  </label>
                  <input
                    type="number"
                    value={inputs.errorRate}
                    onChange={(e) => handleInputChange('errorRate', Number(e.target.value))}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus:ring-2 focus:ring-brand-primary focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Projected Results</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="CurrencyDollarIcon" size={20} className="text-brand-primary" />
                    <span className="text-sm font-medium text-muted-foreground">Monthly Savings</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">
                    ${results.monthlySavings.toLocaleString()}
                  </p>
                </div>

                <div className="bg-muted p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="TrendingUpIcon" size={20} className="text-green-400" />
                    <span className="text-sm font-medium text-muted-foreground">Annual Savings</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">
                    ${results.annualSavings.toLocaleString()}
                  </p>
                </div>

                <div className="bg-muted p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="ChartBarIcon" size={20} className="text-brand-primary" />
                    <span className="text-sm font-medium text-muted-foreground">ROI</span>
                  </div>
                  <p className="text-2xl font-bold text-green-400">
                    {results.roi}%
                  </p>
                </div>

                <div className="bg-muted p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="ClockIcon" size={20} className="text-brand-primary" />
                    <span className="text-sm font-medium text-muted-foreground">Payback Period</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">
                    {results.paybackPeriod} months
                  </p>
                </div>
              </div>

              <div className="bg-brand-gradient p-6 rounded-lg text-center">
                <h4 className="text-lg font-bold text-white mb-2">Ready to Get Started?</h4>
                <p className="text-white/90 mb-4">
                  Schedule a consultation to discuss your specific requirements
                </p>
                <button className="bg-white text-brand-primary px-6 py-2.5 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
                  Book Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ROICalculator;