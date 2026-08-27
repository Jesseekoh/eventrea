'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

const categories = [
  { id: 'music', label: 'Music', icon: '🎵' },
  { id: 'tech', label: 'Tech', icon: '💻' },
  { id: 'art', label: 'Art', icon: '🎨' },
  { id: 'sports', label: 'Sports', icon: '⚽' },
  { id: 'food', label: 'Food', icon: '🍕' },
  { id: 'business', label: 'Business', icon: '💼' },
  { id: 'health', label: 'Health', icon: '🧘' },
  { id: 'education', label: 'Education', icon: '📚' },
];

interface CategoryFilterProps {
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
}

export function CategoryFilter({
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  const [activeCategory, setActiveCategory] = useState(
    selectedCategory || 'all',
  );

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    onCategoryChange?.(categoryId);
  };

  return (
    <div className="w-full py-6">
      {/* <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-2">Browse by Category</h2>
        <p className="text-muted-foreground">
          Find events that match your interests
        </p>
      </div> */}
      <div
        className="flex gap-3 overflow-x-auto scrollbar-hide scroll-smooth pb-4 px-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <button
          onClick={() => handleCategoryClick('all')}
          className={cn(
            'flex-shrink-0 px-4 py-2.5 rounded-sm text-sm font-medium transition-all duration-200 border whitespace-nowrap',
            activeCategory === 'all'
              ? 'bg-primary text-primary-foreground border-primary'
              : 'bg-card text-foreground border-white/10 hover:border-primary/50',
          )}
        >
          All Events
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleCategoryClick(category.id)}
            className={cn(
              'flex-shrink-0 px-4 py-2.5 rounded-sm text-sm font-medium transition-all duration-200 border flex items-center gap-2 whitespace-nowrap',
              activeCategory === category.id
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-card text-foreground border-white/10 hover:border-primary/50',
            )}
          >
            <span>{category.icon}</span>
            <span>{category.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
