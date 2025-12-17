import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface CategoryFilterProps {
  categories: Array<{
    id: string;
    name: string;
    icon: string;
    count: number;
  }>;
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

const CategoryFilter = ({ categories, activeCategory, onCategoryChange }: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap gap-3 mb-8">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-300 ${
            activeCategory === category.id
              ? 'bg-brand-gradient text-white shadow-brand'
              : 'bg-card text-foreground border border-border hover:border-brand-primary hover:text-brand-primary'
          }`}
        >
          <Icon 
            name={category.icon as any} 
            size={18} 
            className={activeCategory === category.id ? 'text-white' : 'text-brand-primary'} 
          />
          <span>{category.name}</span>
          <span className={`px-2 py-0.5 rounded-full text-xs ${
            activeCategory === category.id
              ? 'bg-white/20 text-white' :'bg-muted text-muted-foreground'
          }`}>
            {category.count}
          </span>
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;