/**
 * TopicCard component - displays a single topic with confidence indicator
 */

import { Pressable, View, Text } from 'react-native';
import { Topic } from '@/types';
import { formatDate, daysSinceDate } from '@/lib/dateUtils';
import { getConfidenceBackgroundClass, getConfidenceTextClass } from '@/lib/colorUtils';
import { cn } from '@/lib/utils';

interface TopicCardProps {
  topic: Topic;
  onPress: () => void;
}

export function TopicCard({ topic, onPress }: TopicCardProps) {
  const daysSince = daysSinceDate(topic.lastStudiedDate);
  const confidenceBgClass = getConfidenceBackgroundClass(topic.confidenceLevel);
  const confidenceTextClass = getConfidenceTextClass(topic.confidenceLevel);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <View className={cn('bg-surface rounded-xl p-4 mb-3 border border-border')}>
        {/* Header: Topic name and category */}
        <View className="flex-row items-center justify-between mb-2">
          <Text className="flex-1 text-lg font-semibold text-foreground pr-2" numberOfLines={1}>
            {topic.name}
          </Text>
          <View className={cn('px-3 py-1 rounded-full', confidenceBgClass)}>
            <Text className={cn('text-xs font-semibold', confidenceTextClass)}>
              {topic.category}
            </Text>
          </View>
        </View>

        {/* Confidence stars and level */}
        <View className="flex-row items-center gap-2 mb-2">
          <Text className="text-lg">
            {Array.from({ length: 5 })
              .map((_, i) => (i < topic.confidenceLevel ? '⭐' : '☆'))
              .join('')}
          </Text>
          <Text className={cn('text-sm font-medium', confidenceTextClass)}>
            {topic.confidenceLevel}/5
          </Text>
        </View>

        {/* Last revised date */}
        <View className="flex-row items-center justify-between">
          <Text className="text-xs text-muted">
            Last revised: {daysSince === 0 ? 'Today' : `${daysSince} day${daysSince !== 1 ? 's' : ''} ago`}
          </Text>
          <Text className="text-xs text-muted">{formatDate(topic.lastStudiedDate)}</Text>
        </View>
      </View>
    </Pressable>
  );
}
