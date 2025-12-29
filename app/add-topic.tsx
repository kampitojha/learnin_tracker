import { ScrollView, Text, View, Pressable, Alert, TextInput } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { CategoryPicker } from '@/components/CategoryPicker';
import { ConfidenceSelector } from '@/components/ConfidenceSelector';
import { DatePicker } from '@/components/DatePicker';
import { addTopic } from '@/lib/storage';
import { getTodayDate } from '@/lib/dateUtils';
import { Category, ConfidenceLevel, TopicFormData } from '@/types';

export default function AddTopicScreen() {
  const router = useRouter();
  const [topicName, setTopicName] = useState('');
  const [category, setCategory] = useState<Category>('DSA');
  const [confidence, setConfidence] = useState<ConfidenceLevel>(3);
  const [lastStudiedDate, setLastStudiedDate] = useState(getTodayDate());
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!topicName.trim()) {
      Alert.alert('Error', 'Please enter a topic name');
      return;
    }

    try {
      setLoading(true);
      const formData: TopicFormData = {
        name: topicName.trim(),
        category,
        confidenceLevel: confidence,
        lastStudiedDate,
      };
      await addTopic(formData);
      router.back();
    } catch (error) {
      Alert.alert('Error', 'Failed to save topic. Please try again.');
      console.error('Error saving topic:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer className="p-0">
      <View className="px-6 py-4 border-b border-border flex-row items-center justify-between">
        <Text className="text-2xl font-bold text-foreground">Add Topic</Text>
        <Pressable onPress={() => router.back()}>
          <Text className="text-lg text-primary font-semibold">X</Text>
        </Pressable>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 24 }}>
        <View className="gap-6">
          <View className="gap-2">
            <Text className="text-sm font-semibold text-foreground">Topic Name *</Text>
            <TextInput
              value={topicName}
              onChangeText={setTopicName}
              placeholder="e.g., Binary Search"
              placeholderTextColor="#999"
              className="bg-surface border border-border rounded-lg p-3 text-foreground"
              editable={!loading}
            />
            <Text className="text-xs text-muted">What are you learning?</Text>
          </View>

          <CategoryPicker value={category} onChange={setCategory} />

          <ConfidenceSelector value={confidence} onChange={setConfidence} />

          <DatePicker value={lastStudiedDate} onChange={setLastStudiedDate} />
        </View>
      </ScrollView>

      <View className="px-6 py-4 border-t border-border gap-3 flex-row">
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
          disabled={loading}
        >
          <View className="bg-surface border border-border rounded-lg p-3 items-center">
            <Text className="text-foreground font-semibold">Cancel</Text>
          </View>
        </Pressable>
        <Pressable
          onPress={handleSave}
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
          disabled={loading}
        >
          <View className="bg-primary rounded-lg p-3 items-center">
            <Text className="text-background font-semibold">{loading ? 'Saving...' : 'Save'}</Text>
          </View>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}
