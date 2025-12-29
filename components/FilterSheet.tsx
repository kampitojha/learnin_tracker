/**
 * FilterSheet component - modal for filtering and sorting topics
 */

import { View, Text, Pressable, ScrollView, Modal } from 'react-native';
import { Category, ConfidenceLevel, SortOption } from '@/types';
import { cn } from '@/lib/utils';

interface FilterSheetProps {
  visible: boolean;
  onClose: () => void;
  onApply: (filters: FilterOptions) => void;
  categories: Category[];
  currentFilters: FilterOptions;
}

export interface FilterOptions {
  category?: Category;
  minConfidence?: ConfidenceLevel;
  needsRevision: boolean;
  sortBy: SortOption;
}

export function FilterSheet({
  visible,
  onClose,
  onApply,
  categories,
  currentFilters,
}: FilterSheetProps) {
  const [selectedCategory, setSelectedCategory] = React.useState(currentFilters.category);
  const [selectedConfidence, setSelectedConfidence] = React.useState(currentFilters.minConfidence);
  const [needsRevision, setNeedsRevision] = React.useState(currentFilters.needsRevision);
  const [sortBy, setSortBy] = React.useState(currentFilters.sortBy);

  const handleApply = () => {
    onApply({
      category: selectedCategory,
      minConfidence: selectedConfidence,
      needsRevision,
      sortBy,
    });
    onClose();
  };

  const handleReset = () => {
    setSelectedCategory(undefined);
    setSelectedConfidence(undefined);
    setNeedsRevision(false);
    setSortBy('created');
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 bg-black/50">
        <View className="flex-1 mt-auto bg-background rounded-t-3xl">
          {/* Header */}
          <View className="px-6 py-4 border-b border-border flex-row items-center justify-between">
            <Text className="text-2xl font-bold text-foreground">Filter & Sort</Text>
            <Pressable onPress={onClose}>
              <Text className="text-lg text-primary font-semibold">X</Text>
            </Pressable>
          </View>

          {/* Content */}
          <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 24 }}>
            <View className="gap-6">
              {/* Category Filter */}
              <View className="gap-3">
                <Text className="text-sm font-semibold text-foreground">Category</Text>
                <View className="gap-2">
                  <Pressable
                    onPress={() => setSelectedCategory(undefined)}
                    style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                  >
                    <View
                      className={cn(
                        'px-4 py-2 rounded-lg border-2',
                        selectedCategory === undefined
                          ? 'bg-primary border-primary'
                          : 'bg-surface border-border'
                      )}
                    >
                      <Text
                        className={cn(
                          'font-semibold text-sm',
                          selectedCategory === undefined ? 'text-background' : 'text-foreground'
                        )}
                      >
                        All Categories
                      </Text>
                    </View>
                  </Pressable>
                  {categories.map((category) => (
                    <Pressable
                      key={category}
                      onPress={() => setSelectedCategory(category)}
                      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                    >
                      <View
                        className={cn(
                          'px-4 py-2 rounded-lg border-2',
                          selectedCategory === category
                            ? 'bg-primary border-primary'
                            : 'bg-surface border-border'
                        )}
                      >
                        <Text
                          className={cn(
                            'font-semibold text-sm',
                            selectedCategory === category ? 'text-background' : 'text-foreground'
                          )}
                        >
                          {category}
                        </Text>
                      </View>
                    </Pressable>
                  ))}
                </View>
              </View>

              {/* Confidence Filter */}
              <View className="gap-3">
                <Text className="text-sm font-semibold text-foreground">Minimum Confidence</Text>
                <View className="gap-2">
                  {[undefined, 1, 2, 3, 4, 5].map((level) => (
                    <Pressable
                      key={level}
                      onPress={() => setSelectedConfidence(level as ConfidenceLevel | undefined)}
                      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                    >
                      <View
                        className={cn(
                          'px-4 py-2 rounded-lg border-2',
                          selectedConfidence === level
                            ? 'bg-primary border-primary'
                            : 'bg-surface border-border'
                        )}
                      >
                        <Text
                          className={cn(
                            'font-semibold text-sm',
                            selectedConfidence === level ? 'text-background' : 'text-foreground'
                          )}
                        >
                          {level === undefined ? 'All Levels' : `${level}/5 and above`}
                        </Text>
                      </View>
                    </Pressable>
                  ))}
                </View>
              </View>

              {/* Needs Revision Filter */}
              <View className="gap-3">
                <Text className="text-sm font-semibold text-foreground">Status</Text>
                <Pressable
                  onPress={() => setNeedsRevision(!needsRevision)}
                  style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                >
                  <View
                    className={cn(
                      'px-4 py-3 rounded-lg border-2 flex-row items-center',
                      needsRevision ? 'bg-warning border-warning' : 'bg-surface border-border'
                    )}
                  >
                    <View
                      className={cn(
                        'w-5 h-5 rounded border-2 mr-3',
                        needsRevision ? 'bg-warning border-warning' : 'border-border'
                      )}
                    >
                      {needsRevision && <Text className="text-background font-bold text-center">✓</Text>}
                    </View>
                    <Text
                      className={cn(
                        'font-semibold text-sm',
                        needsRevision ? 'text-background' : 'text-foreground'
                      )}
                    >
                      Show only topics needing revision
                    </Text>
                  </View>
                </Pressable>
              </View>

              {/* Sort Options */}
              <View className="gap-3">
                <Text className="text-sm font-semibold text-foreground">Sort By</Text>
                <View className="gap-2">
                  {(['created', 'name', 'confidence', 'lastStudied'] as SortOption[]).map((option) => (
                    <Pressable
                      key={option}
                      onPress={() => setSortBy(option)}
                      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                    >
                      <View
                        className={cn(
                          'px-4 py-2 rounded-lg border-2',
                          sortBy === option ? 'bg-primary border-primary' : 'bg-surface border-border'
                        )}
                      >
                        <Text
                          className={cn(
                            'font-semibold text-sm',
                            sortBy === option ? 'text-background' : 'text-foreground'
                          )}
                        >
                          {option === 'created' && 'Newest First'}
                          {option === 'name' && 'Alphabetical'}
                          {option === 'confidence' && 'Lowest Confidence First'}
                          {option === 'lastStudied' && 'Oldest Revised First'}
                        </Text>
                      </View>
                    </Pressable>
                  ))}
                </View>
              </View>
            </View>
          </ScrollView>

          {/* Footer Buttons */}
          <View className="px-6 py-4 border-t border-border gap-3 flex-row">
            <Pressable onPress={handleReset} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}>
              <View className="bg-surface border border-border rounded-lg p-3 items-center">
                <Text className="text-foreground font-semibold">Reset</Text>
              </View>
            </Pressable>
            <Pressable onPress={handleApply} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}>
              <View className="bg-primary rounded-lg p-3 items-center">
                <Text className="text-background font-semibold">Apply</Text>
              </View>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

import React from 'react';
