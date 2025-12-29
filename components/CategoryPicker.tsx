/**
 * CategoryPicker component - allows user to select topic category
 */

import { View, Pressable, Text, ScrollView } from 'react-native';
import { Category } from '@/types';
import { cn } from '@/lib/utils';

interface CategoryPickerProps {
  value: Category;
  onChange: (category: Category) => void;
  label?: string;
}

const CATEGORIES: Category[] = ['DSA', 'React', 'Backend', 'CS', 'Other'];

export function CategoryPicker({ value, onChange, label = 'Category' }: CategoryPickerProps) {
  return (
    <View className="gap-3">
      {label && <Text className="text-sm font-semibold text-foreground">{label}</Text>}
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row gap-2">
        {CATEGORIES.map((category) => {
          const isSelected = value === category;

          return (
            <Pressable
              key={category}
              onPress={() => onChange(category)}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <View
                className={cn(
                  'px-4 py-2 rounded-full border-2',
                  isSelected
                    ? 'bg-primary border-primary'
                    : 'bg-surface border-border'
                )}
              >
                <Text
                  className={cn(
                    'font-semibold text-sm',
                    isSelected ? 'text-background' : 'text-foreground'
                  )}
                >
                  {category}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
