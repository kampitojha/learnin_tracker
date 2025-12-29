import { ScrollView, Text, View, Pressable, Alert } from 'react-native';
import { useEffect, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { getTopic, updateTopic, deleteTopic } from '@/lib/storage';
import { formatDate, daysSinceDate, getRevisionStatus, getRevisionDays } from '@/lib/dateUtils';
import { getConfidenceBackgroundClass, getConfidenceTextClass } from '@/lib/colorUtils';
import { Topic } from '@/types';
import { cn } from '@/lib/utils';

export default function TopicDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [topic, setTopic] = useState<Topic | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTopic();
  }, [id]);

  const loadTopic = async () => {
    if (!id) return;
    try {
      setLoading(true);
      const data = await getTopic(id);
      setTopic(data);
    } catch (error) {
      console.error('Error loading topic:', error);
      Alert.alert('Error', 'Failed to load topic');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRevised = async () => {
    if (!topic) return;
    try {
      const today = new Date();
      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, '0');
      const day = String(today.getDate()).padStart(2, '0');
      const todayDate = `${year}-${month}-${day}`;

      const updated = await updateTopic(id, {
        lastStudiedDate: todayDate,
      });
      if (updated) {
        setTopic(updated);
        Alert.alert('Success', 'Topic marked as revised!');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to update topic');
    }
  };

  const handleEdit = () => {
    router.push(`/edit-topic/${id}`);
  };

  const handleDelete = () => {
    Alert.alert('Delete Topic', 'Are you sure you want to delete this topic?', [
      {
        text: 'Cancel',
        onPress: () => {},
        style: 'cancel',
      },
      {
        text: 'Delete',
        onPress: async () => {
          try {
            const success = await deleteTopic(id);
            if (success) {
              router.back();
            }
          } catch (error) {
            Alert.alert('Error', 'Failed to delete topic');
          }
        },
        style: 'destructive',
      },
    ]);
  };

  if (loading || !topic) {
    return (
      <ScreenContainer className="items-center justify-center">
        <Text className="text-foreground">Loading...</Text>
      </ScreenContainer>
    );
  }

  const daysSince = daysSinceDate(topic.lastStudiedDate);
  const revisionStatus = getRevisionStatus(topic.lastStudiedDate, topic.confidenceLevel);
  const revisionDays = getRevisionDays(topic.confidenceLevel);
  const confidenceBgClass = getConfidenceBackgroundClass(topic.confidenceLevel);
  const confidenceTextClass = getConfidenceTextClass(topic.confidenceLevel);

  return (
    <ScreenContainer className="p-0">
      <View className="px-6 py-4 border-b border-border flex-row items-center justify-between">
        <Pressable onPress={() => router.back()}>
          <Text className="text-lg text-primary font-semibold">Back</Text>
        </Pressable>
        <Text className="text-2xl font-bold text-foreground flex-1 text-center ml-4" numberOfLines={1}>
          {topic.name}
        </Text>
        <View className="w-12" />
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 24 }}>
        <View className="gap-6">
          <View className="gap-3">
            <View className="flex-row items-center gap-3">
              <View className={cn('px-4 py-2 rounded-full', confidenceBgClass)}>
                <Text className={cn('text-sm font-semibold', confidenceTextClass)}>
                  {topic.category}
                </Text>
              </View>
              <View className={cn('px-4 py-2 rounded-full', confidenceBgClass)}>
                <Text className={cn('text-sm font-semibold', confidenceTextClass)}>
                  Confidence: {topic.confidenceLevel}/5
                </Text>
              </View>
            </View>
          </View>

          <View className="gap-2">
            <Text className="text-sm font-semibold text-foreground">Confidence Level</Text>
            <Text className="text-4xl">
              {Array.from({ length: 5 })
                .map((_, i) => (i < topic.confidenceLevel ? '⭐' : '☆'))
                .join('')}
            </Text>
          </View>

          <View className="bg-surface rounded-lg p-4 gap-3 border border-border">
            <Text className="text-sm font-semibold text-foreground">Revision Information</Text>
            <View className="gap-2">
              <View className="flex-row justify-between">
                <Text className="text-sm text-muted">Last Revised:</Text>
                <Text className="text-sm font-semibold text-foreground">{formatDate(topic.lastStudiedDate)}</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-sm text-muted">Days Since:</Text>
                <Text className="text-sm font-semibold text-foreground">{daysSince} day{daysSince !== 1 ? 's' : ''}</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-sm text-muted">Revision Cycle:</Text>
                <Text className="text-sm font-semibold text-foreground">{revisionDays} days</Text>
              </View>
            </View>
          </View>

          <View className={cn('rounded-lg p-4 border', confidenceBgClass, 'border-transparent')}>
            <Text className={cn('text-sm font-semibold text-center', confidenceTextClass)}>
              {revisionStatus}
            </Text>
          </View>

          <View className="bg-surface rounded-lg p-4 gap-2 border border-border">
            <Text className="text-xs text-muted">Created: {formatDate(topic.createdAt.split('T')[0])}</Text>
            <Text className="text-xs text-muted">Last Updated: {formatDate(topic.updatedAt.split('T')[0])}</Text>
          </View>
        </View>
      </ScrollView>

      <View className="px-6 py-4 border-t border-border gap-3">
        <Pressable
          onPress={handleMarkAsRevised}
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
        >
          <View className="bg-primary rounded-lg p-3 items-center">
            <Text className="text-background font-semibold">Mark as Revised</Text>
          </View>
        </Pressable>
        <View className="flex-row gap-3">
          <Pressable
            onPress={handleEdit}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
          >
            <View className="bg-surface border border-border rounded-lg p-3 items-center">
              <Text className="text-foreground font-semibold">Edit</Text>
            </View>
          </Pressable>
          <Pressable
            onPress={handleDelete}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
          >
            <View className="bg-error rounded-lg p-3 items-center">
              <Text className="text-background font-semibold">Delete</Text>
            </View>
          </Pressable>
        </View>
      </View>
    </ScreenContainer>
  );
}
