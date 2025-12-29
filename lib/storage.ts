/**
 * AsyncStorage utility for persisting topics
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Topic, TopicFormData } from '@/types';

const TOPICS_KEY = '@dev_learning_tracker_topics';

/**
 * Get all topics from storage
 */
export async function getTopics(): Promise<Topic[]> {
  try {
    const data = await AsyncStorage.getItem(TOPICS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading topics from storage:', error);
    return [];
  }
}

/**
 * Save a new topic
 */
export async function addTopic(formData: TopicFormData): Promise<Topic> {
  try {
    const topics = await getTopics();
    const newTopic: Topic = {
      id: Date.now().toString(),
      ...formData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    topics.push(newTopic);
    await AsyncStorage.setItem(TOPICS_KEY, JSON.stringify(topics));
    return newTopic;
  } catch (error) {
    console.error('Error adding topic:', error);
    throw error;
  }
}

/**
 * Get a single topic by ID
 */
export async function getTopic(id: string): Promise<Topic | null> {
  try {
    const topics = await getTopics();
    return topics.find((t) => t.id === id) || null;
  } catch (error) {
    console.error('Error getting topic:', error);
    return null;
  }
}

/**
 * Update an existing topic
 */
export async function updateTopic(id: string, updates: Partial<TopicFormData>): Promise<Topic | null> {
  try {
    const topics = await getTopics();
    const index = topics.findIndex((t) => t.id === id);
    if (index === -1) return null;

    const updatedTopic: Topic = {
      ...topics[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    topics[index] = updatedTopic;
    await AsyncStorage.setItem(TOPICS_KEY, JSON.stringify(topics));
    return updatedTopic;
  } catch (error) {
    console.error('Error updating topic:', error);
    return null;
  }
}

/**
 * Delete a topic by ID
 */
export async function deleteTopic(id: string): Promise<boolean> {
  try {
    const topics = await getTopics();
    const filtered = topics.filter((t) => t.id !== id);
    await AsyncStorage.setItem(TOPICS_KEY, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Error deleting topic:', error);
    return false;
  }
}

/**
 * Clear all topics (for testing/reset)
 */
export async function clearAllTopics(): Promise<void> {
  try {
    await AsyncStorage.removeItem(TOPICS_KEY);
  } catch (error) {
    console.error('Error clearing topics:', error);
  }
}
