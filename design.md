# Developer Learning Tracker - Mobile App Design

## Overview

A mobile app designed for developers to track learning topics, manage confidence levels, and receive smart revision reminders based on spaced repetition principles. The app emphasizes quick entry, visual feedback, and actionable insights.

**Design Assumptions:**
- Portrait orientation (9:16) for mobile devices
- One-handed usage with thumb-friendly touch targets
- Follows Apple Human Interface Guidelines (HIG) for iOS-first design
- Local-first data storage (AsyncStorage) for offline access

---

## Screen List

### 1. **Home Screen (Topic List)**
The primary screen showing all learning topics with visual indicators for revision urgency.

**Primary Content:**
- Header with app title and settings icon
- "Add Topic" button (prominent, bottom-right or top-right)
- Scrollable list of topic cards
- Empty state message when no topics exist

**Functionality:**
- Display all topics with:
  - Topic name
  - Category tag (DSA, React, Backend, CS, etc.)
  - Confidence stars (1-5)
  - Last revised date
  - Color-coded status (red/yellow/green based on confidence)
- Pull-to-refresh to reload topics
- Tap topic card to view details
- Swipe to delete (optional, Phase 2)

**Key User Flow:**
1. User opens app → sees Home Screen
2. Sees list of topics with visual indicators
3. Can add new topic or tap existing topic
4. App shows revision reminders (e.g., "Not revised in 7 days")

---

### 2. **Add Topic Screen**
Form to create a new learning topic.

**Primary Content:**
- Header with "Cancel" and "Save" buttons
- Form fields:
  - Topic Name (text input)
  - Category (dropdown/picker: DSA, React, Backend, CS, Other)
  - Confidence Level (1-5 slider or segmented control)
  - Last Studied Date (date picker, defaults to today)
- Submit button

**Functionality:**
- Validate topic name (required)
- Save topic to AsyncStorage
- Return to Home Screen after save
- Show success feedback (toast/haptic)

**Key User Flow:**
1. User taps "Add Topic" button
2. Fills form with topic details
3. Selects confidence level (1-5)
4. Taps "Save"
5. Returns to Home Screen with new topic added

---

### 3. **Topic Detail Screen**
Detailed view of a single topic with edit and revision options.

**Primary Content:**
- Header with topic name
- Topic details:
  - Category tag
  - Confidence level (stars + numeric)
  - Last revised date
  - Days since last revision
  - Revision recommendation (e.g., "Revise in 3 days")
- Action buttons:
  - "Mark as Revised" (primary action)
  - "Edit" (secondary)
  - "Delete" (destructive, optional)

**Functionality:**
- Display full topic information
- "Mark as Revised" updates:
  - Last studied date to today
  - Optionally increase confidence (user can adjust)
- "Edit" navigates to edit form (pre-filled)
- "Delete" removes topic with confirmation

**Key User Flow:**
1. User taps topic from Home Screen
2. Views full details
3. Taps "Mark as Revised"
4. Optionally adjusts confidence
5. Returns to Home Screen with updated topic

---

### 4. **Edit Topic Screen**
Similar to Add Topic Screen but pre-filled with existing data.

**Primary Content:**
- Same form as Add Topic
- Pre-filled with current topic data
- "Update" button instead of "Save"

**Functionality:**
- Edit any field
- Save changes to AsyncStorage
- Return to Topic Detail Screen

---

## Color Scheme & Visual Indicators

### Confidence-Based Colors
- **Red (Low)**: Confidence 1-2 → Urgent revision needed
- **Yellow (Medium)**: Confidence 3 → Moderate revision needed
- **Green (High)**: Confidence 4-5 → Well-learned, less urgent

### Brand Colors
- **Primary**: #0a7ea4 (teal/blue) - for buttons and accents
- **Background**: #ffffff (light) / #151718 (dark)
- **Surface**: #f5f5f5 (light) / #1e2022 (dark) - for cards
- **Text**: #11181C (light) / #ECEDEE (dark)
- **Muted**: #687076 (light) / #9BA1A6 (dark) - for secondary text
- **Success**: #22C55E (green) - for positive actions
- **Warning**: #F59E0B (orange) - for warnings
- **Error**: #EF4444 (red) - for destructive actions

---

## Key User Flows

### Flow 1: Add a New Topic
```
Home Screen
  ↓ (tap "Add Topic")
Add Topic Screen
  ↓ (fill form: "Binary Search", DSA, Confidence 2)
  ↓ (tap "Save")
Home Screen (topic added, red indicator)
```

### Flow 2: Revise a Topic
```
Home Screen
  ↓ (tap topic card)
Topic Detail Screen
  ↓ (see "Not revised in 7 days")
  ↓ (tap "Mark as Revised")
Confidence Adjustment (optional)
  ↓ (confirm)
Home Screen (last revised date updated)
```

### Flow 3: Filter Topics
```
Home Screen
  ↓ (tap filter icon)
Filter Options
  ↓ (select: "Low Confidence Only" or "DSA Category")
  ↓ (tap "Apply")
Home Screen (filtered list shown)
```

---

## Layout Specifics

### Home Screen Card Layout
Each topic card displays:
```
┌─────────────────────────────┐
│ Binary Search        [DSA]  │
│ ⭐⭐☆☆☆ (Confidence: 2)     │
│ Last revised: 7 days ago    │
│ 🔴 Revise soon             │
└─────────────────────────────┘
```

### Spacing & Typography
- **Title**: 24px, bold, foreground color
- **Subtitle**: 16px, regular, muted color
- **Body**: 14px, regular, foreground color
- **Card padding**: 16px
- **Gap between cards**: 12px
- **Button height**: 48px (thumb-friendly)

---

## Navigation Structure

```
Tab Bar (Bottom)
├── Home (Topic List)
└── Stats (Analytics - Phase 3)

Home Screen
├── Add Topic Screen
├── Topic Detail Screen
│   ├── Edit Topic Screen
│   └── Delete Confirmation
└── Filter/Sort Options
```

---

## Phase-Based Implementation

### Phase 1 (MVP)
- ✅ Home Screen with topic list
- ✅ Add Topic Screen
- ✅ Topic Detail Screen
- ✅ AsyncStorage persistence
- ✅ Confidence-based color coding

### Phase 2
- ✅ Edit Topic functionality
- ✅ Filter by category and confidence
- ✅ Sort options (oldest revised first, etc.)
- ✅ Revision reminder logic (display on screen)
- ✅ Delete topic with confirmation

### Phase 3 (Optional)
- 📊 Analytics Screen with charts
- 🧠 Smart revision logic (spaced repetition)
- 🔔 Push notifications for reminders

---

## Accessibility & UX Considerations

1. **Touch Targets**: All buttons and interactive elements ≥ 48px height
2. **Color Contrast**: Ensure text meets WCAG AA standards
3. **Haptic Feedback**: Light haptics on button press, success feedback
4. **Loading States**: Show spinner during async operations
5. **Error Handling**: Display clear error messages for failed operations
6. **Empty States**: Show helpful message when no topics exist

---

## Dark Mode Support

All colors automatically adapt to dark mode via CSS variables. No additional work needed beyond using theme tokens.

---

## Notes for Developer

- Use `ScreenContainer` for all screens to handle SafeArea properly
- Use `FlatList` for topic list (not ScrollView + map)
- Persist all changes to AsyncStorage immediately
- Show haptic feedback on successful actions
- Test on both iOS and Android for consistent behavior
