'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface CalculatorInput {
  label: string;
  key: string;
  type: 'number' | 'select';
  options?: { value: string; label: string }[];
  placeholder?: string;
  prefix?: string;
  suffix?: string;
}

interface ROICalculatorProps {
  className?: string;
}

const ROICalculator = ({ className = '' }: ROICalculatorProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [inputs, setInputs] = useState({
    currentRevenue: '',
    employeeCount: '',
    industry: '',
    projectType: '',
    timeline: ''
  });
  const [results, setResults] = useState({
    projectedROI: 0,
    costSavings: 0,
    revenueIncrease: 0,
    paybackPeriod: 0
  });
  const [isCalculated, setIsCalculated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const calculatorInputs: CalculatorInput[] = [
    {
      label: 'Annual Revenue',
      key: 'currentRevenue',
      type: 'number',
      placeholder: '1000000',
      prefix: '$'
    },
    {
      label: 'Employee Count',
      key: 'employeeCount',
      type: 'number',
      placeholder: '50'
    },
    {
      label: 'Industry',
      key: 'industry',
      type: 'select',
      options: [
        { value: '', label: 'Select Industry' },
        { value: 'fintech', label: 'FinTech' },
        { value: 'healthcare', label: 'Healthcare' },
        { value: 'ecommerce', label: 'E-commerce' },
        { value: 'manufacturing', label: 'Manufacturing' },
        { value: 'education', label: 'Education' }
      ]
    },
    {
      label: 'Project Type',
      key: 'projectType',
      type: 'select',
      options: [
        { value: '', label: 'Select Project Type' },
        { value: 'ai-ml', label: 'AI & Machine Learning' },
        { value: 'cloud', label: 'Cloud Migration' },
        { value: 'automation', label: 'Process Automation' },
        { value: 'analytics', label: 'Data Analytics' },
        { value: 'security', label: 'Cybersecurity' }
      ]
    },
    {
      label: 'Timeline',
      key: 'timeline',
      type: 'select',
      options: [
        { value: '', label: 'Select Timeline' },
        { value: '3', label: '3 months' },
        { value: '6', label: '6 months' },
        { value: '12', label: '12 months' },
        { value: '18', label: '18 months' },
        { value: '24', label: '24 months' }
      ]
    }
  ];

  const handleInputChange = (key: string, value: string) => {
    setInputs(prev => ({ ...prev, [key]: value }));
    setIsCalculated(false);
  };

  const calculateROI = () => {
    if (!isHydrated) return;

    const revenue = parseFloat(inputs.currentRevenue) || 0;
    const employees = parseFloat(inputs.employeeCount) || 0;
    const timeline = parseFloat(inputs.timeline) || 12;

    // Mock calculation based on industry averages and project type
    const industryMultiplier = {
      fintech: 1.4,
      healthcare: 1.2,
      ecommerce: 1.6,
      manufacturing: 1.3,
      education: 1.1
    }[inputs.industry] || 1.2;

    const projectMultiplier = {
      'ai-ml': 1.8,
      'cloud': 1.4,
      'automation': 2.2,
      'analytics': 1.6,
      'security': 1.3
    }[inputs.projectType] || 1.5;

    const baseROI = (revenue * 0.15 * industryMultiplier * projectMultiplier) / timeline;
    const costSavings = employees * 50000 * 0.2 * projectMultiplier;
    const revenueIncrease = revenue * 0.12 * industryMultiplier;
    const paybackPeriod = Math.max(6, 18 - (projectMultiplier * 2));

    setResults({
      projectedROI: Math.round(baseROI),
      costSavings: Math.round(costSavings),
      revenueIncrease: Math.round(revenueIncrease),
      paybackPeriod: Math.round(paybackPeriod)
    });
    setIsCalculated(true);
  };

  const resetCalculator = () => {
    setInputs({
      currentRevenue: '',
      employeeCount: '',
      industry: '',
      projectType: '',
      timeline: ''
    });
    setResults({
      projectedROI: 0,
      costSavings: 0,
      revenueIncrease: 0,
      paybackPeriod: 0
    });
    setIsCalculated(false);
  };

  const isFormValid = inputs.currentRevenue && inputs.employeeCount && inputs.industry && inputs.projectType && inputs.timeline;

  if (!isHydrated) {
    return (
      <div className={`bg-card border border-border rounded-xl p-6 ${className}`}>
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded mb-4"></div>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-12 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-card border border-border rounded-xl overflow-hidden ${className}`}>
      <div className="bg-brand-gradient p-6 text-white">
        <div className="flex items-center space-x-3 mb-2">
          <Icon name="CalculatorIcon" size={24} />
          <h3 className="text-xl font-bold">ROI Calculator</h3>
        </div>
        <p className="text-white/90 text-sm">
          Calculate potential returns based on similar client projects
        </p>
      </div>

      <div className="p-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Input Form */}
          <div className="space-y-4">
            {calculatorInputs.map((input) => (
              <div key={input.key}>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {input.label}
                </label>
                {input.type === 'number' ? (
                  <div className="relative">
                    {input.prefix && (
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                        {input.prefix}
                      </span>
                    )}
                    <input
                      type="number"
                      value={inputs[input.key as keyof typeof inputs]}
                      onChange={(e) => handleInputChange(input.key, e.target.value)}
                      placeholder={input.placeholder}
                      className={`w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent ${
                        input.prefix ? 'pl-8' : ''
                      }`}
                    />
                    {input.suffix && (
                      <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                        {input.suffix}
                      </span>
                    )}
                  </div>
                ) : (
                  <select
                    value={inputs[input.key as keyof typeof inputs]}
                    onChange={(e) => handleInputChange(input.key, e.target.value)}
                    className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent"
                  >
                    {input.options?.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            ))}

            <div className="flex space-x-3 pt-4">
              <button
                onClick={calculateROI}
                disabled={!isFormValid}
                className="flex-1 bg-brand-gradient text-white px-4 py-2 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-brand transition-all duration-300"
              >
                Calculate ROI
              </button>
              <button
                onClick={resetCalculator}
                className="px-4 py-2 border border-border rounded-lg text-muted-foreground hover:text-foreground hover:bg-hover transition-all duration-300"
              >
                <Icon name="ArrowPathIcon" size={16} />
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground mb-4">
              Projected Results
            </h4>
            
            {isCalculated ? (
              <div className="space-y-4">
                <div className="bg-brand-primary/10 border border-brand-primary/20 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="TrendingUpIcon" size={18} className="text-brand-primary" />
                    <span className="text-sm font-medium text-brand-primary">Total ROI</span>
                  </div>
                  <span className="text-2xl font-bold text-foreground">
                    ${results.projectedROI.toLocaleString()}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-muted/50 rounded-lg p-3">
                    <div className="flex items-center space-x-1 mb-1">
                      <Icon name="BanknotesIcon" size={14} className="text-success" />
                      <span className="text-xs text-muted-foreground">Cost Savings</span>
                    </div>
                    <span className="text-lg font-bold text-foreground">
                      ${results.costSavings.toLocaleString()}
                    </span>
                  </div>

                  <div className="bg-muted/50 rounded-lg p-3">
                    <div className="flex items-center space-x-1 mb-1">
                      <Icon name="ChartBarIcon" size={14} className="text-brand-primary" />
                      <span className="text-xs text-muted-foreground">Revenue Boost</span>
                    </div>
                    <span className="text-lg font-bold text-foreground">
                      ${results.revenueIncrease.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="flex items-center space-x-1 mb-1">
                    <Icon name="ClockIcon" size={14} className="text-warning" />
                    <span className="text-xs text-muted-foreground">Payback Period</span>
                  </div>
                  <span className="text-lg font-bold text-foreground">
                    {results.paybackPeriod} months
                  </span>
                </div>

                <div className="bg-muted/30 border border-border rounded-lg p-3 mt-4">
                  <p className="text-xs text-muted-foreground">
                    * Calculations based on industry averages and similar client projects. 
                    Actual results may vary based on specific implementation and business factors.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-center">
                <div>
                  <Icon name="CalculatorIcon" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Fill in the form to calculate your potential ROI
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ROICalculator;