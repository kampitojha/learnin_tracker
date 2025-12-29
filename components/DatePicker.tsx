/**
 * DatePicker component - allows user to select a date
 */

import { View, Pressable, Text, TextInput } from 'react-native';
import { useState } from 'react';
import { formatDate, getTodayDate } from '@/lib/dateUtils';
import { cn } from '@/lib/utils';

interface DatePickerProps {
  value: string; // YYYY-MM-DD format
  onChange: (date: string) => void;
  label?: string;
}

export function DatePicker({ value, onChange, label = 'Last Studied Date' }: DatePickerProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(value);

  const handleSave = () => {
    // Validate date format YYYY-MM-DD
    if (/^\d{4}-\d{2}-\d{2}$/.test(inputValue)) {
      onChange(inputValue);
      setIsEditing(false);
    }
  };

  const handleQuickSelect = (days: number) => {
    const date = new Date();
    date.setDate(date.getDate() - days);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const newDate = `${year}-${month}-${day}`;
    onChange(newDate);
  };

  return (
    <View className="gap-3">
      {label && <Text className="text-sm font-semibold text-foreground">{label}</Text>}

      {/* Current date display */}
      <Pressable
        onPress={() => setIsEditing(!isEditing)}
        style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
      >
        <View className="bg-surface rounded-lg p-3 border border-border">
          <Text className="text-foreground font-medium">{formatDate(value)}</Text>
          <Text className="text-xs text-muted mt-1">Tap to edit</Text>
        </View>
      </Pressable>

      {/* Edit mode */}
      {isEditing && (
        <View className="gap-2">
          <TextInput
            value={inputValue}
            onChangeText={setInputValue}
            placeholder="YYYY-MM-DD"
            placeholderTextColor="#999"
            className="bg-surface border border-border rounded-lg p-3 text-foreground"
          />
          <View className="flex-row gap-2">
            <Pressable
              onPress={handleSave}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
            >
              <View className="bg-primary rounded-lg p-3 items-center">
                <Text className="text-background font-semibold">Save</Text>
              </View>
            </Pressable>
            <Pressable
              onPress={() => setIsEditing(false)}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
            >
              <View className="bg-surface border border-border rounded-lg p-3 items-center">
                <Text className="text-foreground font-semibold">Cancel</Text>
              </View>
            </Pressable>
          </View>
        </View>
      )}

      {/* Quick select buttons */}
      <View className="gap-2">
        <Text className="text-xs text-muted font-semibold">Quick select:</Text>
        <View className="flex-row gap-2">
          <Pressable
            onPress={() => handleQuickSelect(0)}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
          >
            <View className="bg-surface border border-border rounded-lg p-2 items-center">
              <Text className="text-xs font-semibold text-foreground">Today</Text>
            </View>
          </Pressable>
          <Pressable
            onPress={() => handleQuickSelect(1)}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
          >
            <View className="bg-surface border border-border rounded-lg p-2 items-center">
              <Text className="text-xs font-semibold text-foreground">Yesterday</Text>
            </View>
          </Pressable>
          <Pressable
            onPress={() => handleQuickSelect(7)}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
          >
            <View className="bg-surface border border-border rounded-lg p-2 items-center">
              <Text className="text-xs font-semibold text-foreground">1 week</Text>
            </View>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
