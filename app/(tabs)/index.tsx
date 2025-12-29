import { FlatList, Text, View, Pressable, RefreshControl } from 'react-native';
import { useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { TopicCard } from '@/components/TopicCard';
import { FilterSheet, FilterOptions } from '@/components/FilterSheet';
import { getTopics } from '@/lib/storage';
import { filterTopics, sortTopics, getCategories } from '@/lib/filterUtils';
import { Topic } from '@/types';
import React from 'react';

export default function HomeScreen() {
  const router = useRouter();
  const [topics, setTopics] = useState<Topic[]>([]);
  const [filteredTopics, setFilteredTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showFilterSheet, setShowFilterSheet] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    needsRevision: false,
    sortBy: 'created',
  });

  useFocusEffect(
    React.useCallback(() => {
      loadTopics();
    }, [])
  );

  const loadTopics = async () => {
    try {
      setLoading(true);
      const data = await getTopics();
      setTopics(data);
      applyFilters(data);
    } catch (error) {
      console.error('Error loading topics:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = (data: Topic[]) => {
    let result = filterTopics(data, {
      category: filters.category,
      minConfidence: filters.minConfidence,
      needsRevision: filters.needsRevision,
    });
    result = sortTopics(result, filters.sortBy);
    setFilteredTopics(result);
  };

  const handleApplyFilters = (newFilters: FilterOptions) => {
    setFilters(newFilters);
    applyFilters(topics);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadTopics();
    setRefreshing(false);
  };

  const handleAddTopic = () => {
    router.push('/add-topic');
  };

  const handleTopicPress = (topicId: string) => {
    router.push(`/topic/${topicId}`);
  };

  return (
    <ScreenContainer className="p-0">
      {/* Header */}
      <View className="px-6 py-4 border-b border-border">
        <Text className="text-3xl font-bold text-foreground">Learning Tracker</Text>
        <Text className="text-sm text-muted mt-1">Track your learning progress</Text>
      </View>

      {/* Filter Button */}
      <View className="px-6 py-3 border-b border-border flex-row justify-end">
        <Pressable
          onPress={() => setShowFilterSheet(true)}
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
        >
          <View className="px-4 py-2 bg-surface rounded-lg border border-border flex-row items-center gap-2">
            <Text className="text-sm font-semibold text-foreground">Filter</Text>
          </View>
        </Pressable>
      </View>

      {/* Topics List */}
      {filteredTopics.length === 0 && topics.length === 0 ? (
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-4xl mb-4">📚</Text>
          <Text className="text-lg font-semibold text-foreground mb-2">No topics yet</Text>
          <Text className="text-sm text-muted text-center mb-6">
            Start by adding your first learning topic. Tap the button below to get started!
          </Text>
          <Pressable
            onPress={handleAddTopic}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
          >
            <View className="bg-primary px-6 py-3 rounded-full">
              <Text className="text-background font-semibold">Add Your First Topic</Text>
            </View>
          </Pressable>
        </View>
      ) : filteredTopics.length === 0 ? (
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-4xl mb-4">Search</Text>
          <Text className="text-lg font-semibold text-foreground mb-2">No topics found</Text>
          <Text className="text-sm text-muted text-center">
            Try adjusting your filters to see more topics.
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredTopics}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TopicCard topic={item} onPress={() => handleTopicPress(item.id)} />
          )}
          contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 16, paddingBottom: 100 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
        />
      )}

      {/* Add Topic Button (FAB) */}
      <Pressable
        onPress={handleAddTopic}
        style={({ pressed }) => [
          {
            opacity: pressed ? 0.7 : 1,
            position: 'absolute',
            bottom: 24,
            right: 24,
          },
        ]}
      >
        <View className="bg-primary rounded-full w-14 h-14 items-center justify-center shadow-lg">
          <Text className="text-2xl text-background font-bold">+</Text>
        </View>
      </Pressable>

      {/* Filter Sheet Modal */}
      <FilterSheet
        visible={showFilterSheet}
        onClose={() => setShowFilterSheet(false)}
        onApply={handleApplyFilters}
        categories={getCategories(topics)}
        currentFilters={filters}
      />
    </ScreenContainer>
  );
}
