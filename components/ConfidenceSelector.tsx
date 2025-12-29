/**
 * ConfidenceSelector component - allows user to select confidence level 1-5
 */

import { View, Pressable, Text } from 'react-native';
import { ConfidenceLevel } from '@/types';
import { cn } from '@/lib/utils';
import { getConfidenceBackgroundClass, getConfidenceTextClass } from '@/lib/colorUtils';

interface ConfidenceSelectorProps {
  value: ConfidenceLevel;
  onChange: (level: ConfidenceLevel) => void;
  label?: string;
}

export function ConfidenceSelector({ value, onChange, label = 'Confidence Level' }: ConfidenceSelectorProps) {
  const levels: ConfidenceLevel[] = [1, 2, 3, 4, 5];

  return (
    <View className="gap-3">
      {label && <Text className="text-sm font-semibold text-foreground">{label}</Text>}
      
      <View className="flex-row gap-2 justify-between">
        {levels.map((level) => {
          const isSelected = value === level;
          const bgClass = getConfidenceBackgroundClass(level);
          const textClass = getConfidenceTextClass(level);

          return (
            <Pressable
              key={level}
              onPress={() => onChange(level)}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.7 : 1,
                  flex: 1,
                },
              ]}
            >
              <View
                className={cn(
                  'py-3 px-2 rounded-lg border-2 items-center justify-center',
                  isSelected ? cn(bgClass, 'border-primary') : 'bg-surface border-border'
                )}
              >
                <Text className={cn('text-2xl mb-1', isSelected ? textClass : 'text-muted')}>
                  {Array.from({ length: 5 })
                    .map((_, i) => (i < level ? '⭐' : '☆'))
                    .join('')}
                </Text>
                <Text className={cn('text-xs font-semibold', isSelected ? textClass : 'text-muted')}>
                  {level}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      {/* Helper text */}
      <Text className="text-xs text-muted mt-1">
        {value === 1 && 'Bilkul weak - revise in 3 days'}
        {value === 2 && 'Weak - revise in 5 days'}
        {value === 3 && 'Medium - revise in 7 days'}
        {value === 4 && 'Strong - revise in 10 days'}
        {value === 5 && 'Full confident - revise in 15 days'}
      </Text>
    </View>
  );
}
