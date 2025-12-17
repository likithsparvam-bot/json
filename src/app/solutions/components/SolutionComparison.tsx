import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface ComparisonFeature {
  name: string;
  basic: boolean | string;
  advanced: boolean | string;
  enterprise: boolean | string;
}

interface SolutionComparisonProps {
  features: ComparisonFeature[];
}

const SolutionComparison = ({ features }: SolutionComparisonProps) => {
  const renderFeatureValue = (value: boolean | string) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Icon name="CheckIcon" size={20} className="text-green-400" />
      ) : (
        <Icon name="XMarkIcon" size={20} className="text-red-400" />
      );
    }
    return <span className="text-sm text-foreground">{value}</span>;
  };

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <div className="p-6 border-b border-border">
        <h3 className="text-xl font-bold text-foreground">Solution Comparison</h3>
        <p className="text-muted-foreground mt-1">Compare features across different tiers</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left p-4 font-semibold text-foreground">Features</th>
              <th className="text-center p-4 font-semibold text-foreground">
                <div className="flex flex-col items-center">
                  <span>Basic</span>
                  <span className="text-xs text-green-400 font-normal">$5K - $15K</span>
                </div>
              </th>
              <th className="text-center p-4 font-semibold text-foreground">
                <div className="flex flex-col items-center">
                  <span>Advanced</span>
                  <span className="text-xs text-yellow-400 font-normal">$15K - $50K</span>
                </div>
              </th>
              <th className="text-center p-4 font-semibold text-foreground">
                <div className="flex flex-col items-center">
                  <span>Enterprise</span>
                  <span className="text-xs text-orange-400 font-normal">$50K+</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {features.map((feature, index) => (
              <tr key={index} className="border-b border-border hover:bg-muted/50 transition-colors duration-300">
                <td className="p-4 font-medium text-foreground">{feature.name}</td>
                <td className="p-4 text-center">{renderFeatureValue(feature.basic)}</td>
                <td className="p-4 text-center">{renderFeatureValue(feature.advanced)}</td>
                <td className="p-4 text-center">{renderFeatureValue(feature.enterprise)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-6 bg-muted/30">
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="flex-1 bg-brand-gradient text-white px-6 py-3 rounded-lg font-semibold hover:shadow-brand-lg transform hover:scale-105 transition-all duration-300">
            Get Custom Quote
          </button>
          <button className="flex-1 border border-brand-primary text-brand-primary px-6 py-3 rounded-lg font-semibold hover:bg-brand-primary hover:text-black transition-all duration-300">
            Schedule Demo
          </button>
        </div>
      </div>
    </div>
  );
};

export default SolutionComparison;