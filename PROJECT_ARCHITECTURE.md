# 🏗️ Learning Tracker - Complete Project Architecture (Hinglish)

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Project Entry Points](#project-entry-points)
4. [Folder Structure Explained](#folder-structure-explained)
5. [Data Flow Architecture](#data-flow-architecture)
6. [Key Files Detailed Explanation](#key-files-detailed-explanation)
7. [How Everything Connects](#how-everything-connects)
8. [Request Lifecycle](#request-lifecycle)

---

## 🎯 Project Overview

**Learning Tracker** ek **full-stack React Native + Expo application** hai jo learning topics ko track karne ke liye bana hai.

### Architecture Type:

- **Frontend**: React Native (Expo) with TypeScript
- **Backend**: Express.js + tRPC
- **Database**: MySQL (Drizzle ORM)
- **Storage**: AsyncStorage (local device storage for topics)
- **Communication**: tRPC (Type-safe API calls)

---

## 🛠️ Technology Stack

```
┌─────────────────────────────────────────┐
│         FRONTEND (Mobile/Web)           │
├─────────────────────────────────────────┤
│ • React Native (0.81.5)                 │
│ • Expo (SDK 54)                         │
│ • TypeScript                            │
│ • Expo Router (File-based routing)     │
│ • NativeWind (Tailwind CSS for RN)     │
│ • TanStack Query (Data fetching)       │
│ • tRPC React (Type-safe client)        │
└─────────────────────────────────────────┘
              ↕️ (HTTP/tRPC)
┌─────────────────────────────────────────┐
│          BACKEND (Server)               │
├─────────────────────────────────────────┤
│ • Express.js                            │
│ • tRPC Server (Type-safe API)          │
│ • Node.js + TypeScript                  │
│ • MySQL Database                        │
│ • Drizzle ORM                           │
└─────────────────────────────────────────┘
```

---

## 🚀 Project Entry Points

### 1️⃣ **Frontend Entry Point**

```
📁 app/_layout.tsx
   ↓
   RootLayout component render hota hai
   ↓
   Expo Router navigation initialize hota hai
```

**Kya hota hai:**

- App start hone par sabse pehle `app/_layout.tsx` execute hota hai
- Ye file:
  - tRPC client setup karti hai
  - React Query provider setup karti hai
  - Theme provider initialize karti hai
  - Navigation stack configure karti hai
  - Safe area handling setup karti hai

### 2️⃣ **Backend Entry Point**

```
📁 server/_core/index.ts
   ↓
   Express app create hota hai
   ↓
   Server port 3000 par listen karta hai
```

**Kya hota hai:**

- Server start hone par `server/_core/index.ts` execute hota hai
- Ye file:
  - Express server create karti hai
  - CORS configure karti hai
  - tRPC routes register karti hai
  - OAuth routes setup karti hai
  - Health check endpoint banati hai (`/api/health`)
  - Port 3000 (ya available port) par server start karti hai

### 3️⃣ **Development Entry Point**

```bash
# package.json scripts
pnpm dev
   ↓
   Concurrently dono commands run hote hain:
   1. pnpm dev:server  → Backend server (port 3000)
   2. pnpm dev:metro   → Expo Metro bundler (port 8081)
```

---

## 📂 Folder Structure Explained

```
dev_learning_tracker/
│
├── 📁 app/                           # FRONTEND - All screens and routes
│   ├── 📁 (tabs)/                    # Tab navigation group
│   │   ├── index.tsx                 # Home screen (topic list)
│   │   └── _layout.tsx               # Tab layout configuration
│   ├── add-topic.tsx                 # Add new topic screen
│   ├── 📁 topic/
│   │   └── [id].tsx                  # Topic detail screen (dynamic route)
│   └── _layout.tsx                   # 🔥 ROOT LAYOUT - App entry point
│
├── 📁 server/                        # BACKEND - API and business logic
│   ├── 📁 _core/                     # Core server utilities
│   │   ├── index.ts                  # 🔥 SERVER ENTRY POINT
│   │   ├── trpc.ts                   # tRPC router configuration
│   │   ├── context.ts                # Request context (user, cookies)
│   │   ├── oauth.ts                  # OAuth handling
│   │   ├── cookies.ts                # Cookie management
│   │   └── systemRouter.ts           # System health routes
│   ├── routers.ts                    # 🔥 API ROUTES DEFINITION
│   ├── db.ts                         # Database connection
│   └── storage.ts                    # Data storage operations
│
├── 📁 lib/                           # SHARED UTILITIES (Frontend)
│   ├── trpc.ts                       # 🔥 tRPC CLIENT SETUP
│   ├── storage.ts                    # AsyncStorage operations
│   ├── dateUtils.ts                  # Date formatting functions
│   ├── colorUtils.ts                 # UI color mapping
│   ├── filterUtils.ts                # Topic filtering logic
│   └── theme-provider.tsx            # Dark/Light theme provider
│
├── 📁 components/                    # REUSABLE UI COMPONENTS
│   ├── TopicCard.tsx                 # Individual topic card
│   ├── FilterSheet.tsx               # Filter modal
│   ├── CategoryPicker.tsx            # Category selector
│   └── screen-container.tsx          # Screen wrapper component
│
├── 📁 shared/                        # SHARED CODE (Frontend + Backend)
│   ├── const.ts                      # Constants (cookie names, etc.)
│   └── types.ts                      # Shared TypeScript types
│
├── 📁 types/                         # TYPE DEFINITIONS
│   └── index.ts                      # Topic, Category types
│
├── 📁 drizzle/                       # DATABASE MIGRATIONS
│   └── migrations/                   # SQL migration files
│
├── package.json                      # Dependencies & scripts
├── app.config.ts                     # Expo configuration
├── tsconfig.json                     # TypeScript config
└── drizzle.config.ts                 # Database config
```

---

## 🔄 Data Flow Architecture

### **Complete Flow Diagram:**

```
┌────────────────────────────────────────────────────────────────┐
│                     USER INTERACTION                            │
│  User opens app → Clicks "Add Topic" → Fills form → Saves     │
└────────────────────────────────────────────────────────────────┘
                              ↓
┌────────────────────────────────────────────────────────────────┐
│                  FRONTEND (React Native)                        │
│  📁 app/add-topic.tsx                                          │
│     • User input form render hota hai                          │
│     • saveTopic() function call hota hai (lib/storage.ts)     │
└────────────────────────────────────────────────────────────────┘
                              ↓
┌────────────────────────────────────────────────────────────────┐
│               LOCAL STORAGE LAYER                               │
│  📁 lib/storage.ts                                             │
│     • AsyncStorage.setItem() chalata hai                       │
│     • Data JSON format mein save hota hai                      │
│     • Device ki local storage mein store hota hai              │
└────────────────────────────────────────────────────────────────┘
                              ↓
┌────────────────────────────────────────────────────────────────┐
│                    NAVIGATION                                   │
│  • router.back() call hota hai                                 │
│  • User home screen par redirect hota hai                      │
└────────────────────────────────────────────────────────────────┘
                              ↓
┌────────────────────────────────────────────────────────────────┐
│                 HOME SCREEN REFRESH                             │
│  📁 app/(tabs)/index.tsx                                       │
│     • useFocusEffect hook trigger hota hai                     │
│     • loadTopics() function run hota hai                       │
│     • getTopics() se AsyncStorage se data fetch hota hai       │
│     • Topics list UI mein render hote hain                     │
└────────────────────────────────────────────────────────────────┘
```

### **Optional: tRPC Flow (Future API Calls)**

```
Frontend                 tRPC Client              Backend
───────                 ───────────              ───────
  User Action
     ↓
  trpc.auth.me.useQuery()  ──────→  HTTP Request  ──────→  server/routers.ts
     ↓                              (Batched)                    ↓
  React Query                                            publicProcedure
  manages state                                          executes query
     ↓                                                           ↓
  Auto-refetch          ←──────  HTTP Response  ←──────  Returns user data
     ↓                            (SuperJSON)
  UI updates
  automatically
```

---

## 🔍 Key Files Detailed Explanation

### 1️⃣ **app/\_layout.tsx** (Root Entry Point)

**Kya karta hai:**

```typescript
export default function RootLayout() {
  // 1. tRPC client banata hai (type-safe API calls ke liye)
  const [trpcClient] = useState(() => createTRPCClient());

  // 2. React Query client banata hai (data caching ke liye)
  const [queryClient] = useState(() => new QueryClient());

  // 3. Providers wrap karta hai:
  return (
    <ThemeProvider>                    // Dark/Light mode
      <SafeAreaProvider>               // Device safe area handling
        <trpc.Provider>                // tRPC context
          <QueryClientProvider>        // React Query cache
            <Stack>                    // Navigation stack
              <Stack.Screen name="(tabs)" />
            </Stack>
          </QueryClientProvider>
        </trpc.Provider>
      </SafeAreaProvider>
    </ThemeProvider>
  );
}
```

**Flow:**

```
App starts
  ↓
_layout.tsx loads
  ↓
Providers initialize
  ↓
Navigation starts
  ↓
First screen (tabs/index.tsx) renders
```

---

### 2️⃣ **app/(tabs)/index.tsx** (Home Screen)

**Kya karta hai:**

```typescript
export default function HomeScreen() {
  // 1. Topics load karta hai AsyncStorage se
  const loadTopics = async () => {
    const data = await getTopics();  // lib/storage.ts se
    setTopics(data);
  };

  // 2. Screen focus hone par data reload karta hai
  useFocusEffect(() => {
    loadTopics();
  });

  // 3. Filter aur sort apply karta hai
  const applyFilters = (data) => {
    let result = filterTopics(data, filters);
    result = sortTopics(result, sortBy);
    return result;
  };

  // 4. UI render karta hai
  return (
    <ScreenContainer>
      <FlatList data={filteredTopics} />
      <FAB onPress={() => router.push('/add-topic')} />
    </ScreenContainer>
  );
}
```

**Flow:**

```
User opens app
  ↓
index.tsx renders
  ↓
useFocusEffect triggers
  ↓
loadTopics() calls
  ↓
getTopics() from AsyncStorage
  ↓
Data displays in FlatList
```

---

### 3️⃣ **lib/storage.ts** (Data Layer)

**Kya karta hai:**

```typescript
// Topics ko save karta hai
export async function saveTopic(topic: Topic) {
  const topics = await getTopics();
  topics.push(topic);
  await AsyncStorage.setItem(TOPICS_KEY, JSON.stringify(topics));
}

// Topics ko fetch karta hai
export async function getTopics(): Promise<Topic[]> {
  const data = await AsyncStorage.getItem(TOPICS_KEY);
  return data ? JSON.parse(data) : [];
}

// Topic update karta hai
export async function updateTopic(id: string, updates: Partial<Topic>) {
  const topics = await getTopics();
  const index = topics.findIndex((t) => t.id === id);
  topics[index] = { ...topics[index], ...updates };
  await AsyncStorage.setItem(TOPICS_KEY, JSON.stringify(topics));
}
```

**Data Storage:**

```
AsyncStorage (Device Local Storage)
  ↓
Key: "@learning_tracker_topics"
  ↓
Value: JSON string
[
  {
    "id": "uuid-123",
    "name": "Binary Search",
    "category": "DSA",
    "confidence": 3,
    "lastStudied": "2025-12-29",
    "createdAt": "2025-12-20"
  },
  ...
]
```

---

### 4️⃣ **server/\_core/index.ts** (Backend Entry)

**Kya karta hai:**

```typescript
async function startServer() {
  // 1. Express app banata hai
  const app = express();

  // 2. CORS enable karta hai
  app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    next();
  });

  // 3. Health check endpoint
  app.get("/api/health", (_, res) => {
    res.json({ ok: true });
  });

  // 4. tRPC middleware register karta hai
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter, // server/routers.ts se
      createContext, // Request context
    })
  );

  // 5. Server start karta hai
  server.listen(3000, () => {
    console.log("Server listening on port 3000");
  });
}

startServer();
```

**Server Flow:**

```
npm run dev:server
  ↓
index.ts executes
  ↓
Express app initializes
  ↓
Middlewares register
  ↓
tRPC routes mount
  ↓
Server listens on port 3000
```

---

### 5️⃣ **server/routers.ts** (API Routes)

**Kya karta hai:**

```typescript
export const appRouter = router({
  // System routes (health, info)
  system: systemRouter,

  // Auth routes
  auth: router({
    // Get current user
    me: publicProcedure.query(({ ctx }) => ctx.user),

    // Logout user
    logout: publicProcedure.mutation(({ ctx }) => {
      ctx.res.clearCookie(COOKIE_NAME);
      return { success: true };
    }),
  }),

  // TODO: Add more routes here
  // topics: router({
  //   list: publicProcedure.query(() => db.getTopics()),
  //   create: publicProcedure.mutation() => ...
  // })
});

export type AppRouter = typeof appRouter;
```

**tRPC Route Structure:**

```
/api/trpc/
  ├── system.info     → System information
  ├── auth.me         → Get logged-in user
  └── auth.logout     → Clear session
```

---

### 6️⃣ **lib/trpc.ts** (Frontend tRPC Client)

**Kya karta hai:**

```typescript
// 1. tRPC React hooks create karta hai
export const trpc = createTRPCReact<AppRouter>();

// 2. Client configuration
export function createTRPCClient() {
  return trpc.createClient({
    links: [
      httpBatchLink({
        url: `${getApiBaseUrl()}/api/trpc`, // Server URL
        transformer: superjson, // Data serialization

        // Authentication header add karta hai
        async headers() {
          const token = await Auth.getSessionToken();
          return token ? { Authorization: `Bearer ${token}` } : {};
        },

        // Credentials include karta hai
        fetch(url, options) {
          return fetch(url, {
            ...options,
            credentials: "include",
          });
        },
      }),
    ],
  });
}
```

**Frontend Usage:**

```typescript
// Component mein tRPC use karna
function MyComponent() {
  // Automatic type-safety!
  const { data: user } = trpc.auth.me.useQuery();
  const logout = trpc.auth.logout.useMutation();

  return <Text>{user?.name}</Text>;
}
```

---

## 🔗 How Everything Connects

### **Complete Connection Map:**

```
┌──────────────────────────────────────────────────────────────┐
│                    APP STARTUP                                │
└──────────────────────────────────────────────────────────────┘
                         │
         ┌───────────────┴───────────────┐
         ↓                               ↓
  ┌─────────────┐                ┌──────────────┐
  │  Frontend   │                │   Backend    │
  │  (Port      │                │   (Port      │
  │   8081)     │                │    3000)     │
  └─────────────┘                └──────────────┘
         │                               │
         ↓                               ↓
  app/_layout.tsx              server/_core/index.ts
         │                               │
         ├─→ Creates tRPC client         ├─→ Express app init
         ├─→ Providers setup             ├─→ CORS setup
         └─→ Navigation init             ├─→ tRPC middleware
                                        └─→ Listens on port
         │
         ↓
  Expo Router activates
         │
         ↓
  app/(tabs)/index.tsx renders
         │
         ├─→ Calls lib/storage.ts
         │      │
         │      ↓
         │   AsyncStorage
         │   (Local Device)
         │
         ├─→ Displays topics list
         │
         └─→ User can click "Add Topic"
                 │
                 ↓
         app/add-topic.tsx renders
                 │
                 ├─→ User fills form
                 ├─→ saveTopic() calls
                 │      │
                 │      ↓
                 │   AsyncStorage saves
                 │
                 └─→ router.back()
                         │
                         ↓
                  Home screen refreshes
```

---

## 🌊 Request Lifecycle (Detailed)

### **Example: User adds a new topic**

```
┌─────────────────────────────────────────────────────────────┐
│ STEP 1: User Interaction                                     │
└─────────────────────────────────────────────────────────────┘
User taps "+" button on home screen
  ↓
router.push('/add-topic') executes
  ↓
Expo Router navigates to app/add-topic.tsx

┌─────────────────────────────────────────────────────────────┐
│ STEP 2: Form Rendering                                       │
└─────────────────────────────────────────────────────────────┘
add-topic.tsx component renders
  ↓
State initialize hota hai:
  - name: ""
  - category: "DSA"
  - confidence: 3
  - lastStudied: new Date()
  ↓
Form fields display hote hain

┌─────────────────────────────────────────────────────────────┐
│ STEP 3: User Fills Form                                      │
└─────────────────────────────────────────────────────────────┘
User types:
  - Name: "Binary Search"
  - Selects category: "DSA"
  - Selects confidence: 4 stars
  - Selects date: Dec 29, 2025
  ↓
State updates on every change

┌─────────────────────────────────────────────────────────────┐
│ STEP 4: Save Button Pressed                                  │
└─────────────────────────────────────────────────────────────┘
handleSave() function triggers
  ↓
Creates topic object:
  {
    id: "uuid-generated",
    name: "Binary Search",
    category: "DSA",
    confidence: 4,
    lastStudied: "2025-12-29",
    createdAt: "2025-12-29",
  }
  ↓
Calls: saveTopic(newTopic)

┌─────────────────────────────────────────────────────────────┐
│ STEP 5: Storage Layer                                        │
└─────────────────────────────────────────────────────────────┘
lib/storage.ts → saveTopic()
  ↓
1. Existing topics fetch karta hai:
   const topics = await getTopics();
   // AsyncStorage.getItem('@learning_tracker_topics')
  ↓
2. New topic add karta hai:
   topics.push(newTopic);
  ↓
3. AsyncStorage mein save karta hai:
   await AsyncStorage.setItem(
     '@learning_tracker_topics',
     JSON.stringify(topics)
   );

┌─────────────────────────────────────────────────────────────┐
│ STEP 6: Navigation Back                                      │
└─────────────────────────────────────────────────────────────┘
router.back() calls
  ↓
User home screen par navigate hota hai

┌─────────────────────────────────────────────────────────────┐
│ STEP 7: Home Screen Refresh                                  │
└─────────────────────────────────────────────────────────────┘
app/(tabs)/index.tsx
  ↓
useFocusEffect hook triggers (screen focus par)
  ↓
loadTopics() calls
  ↓
getTopics() from AsyncStorage
  ↓
Data state mein set hota hai: setTopics(data)
  ↓
applyFilters() runs
  ↓
FlatList re-renders with new topic
  ↓
✅ User ko naya topic dikhta hai!
```

---

## 🎨 Component Hierarchy

```
RootLayout (_layout.tsx)
  │
  ├─→ ThemeProvider
  │     │
  │     ├─→ SafeAreaProvider
  │     │     │
  │     │     ├─→ GestureHandlerRootView
  │     │     │     │
  │     │     │     ├─→ tRPC.Provider
  │     │     │     │     │
  │     │     │     │     ├─→ QueryClientProvider
  │     │     │     │     │     │
  │     │     │     │     │     ├─→ Stack (Navigation)
  │     │     │     │     │     │     │
  │     │     │     │     │     │     ├─→ (tabs)/_layout.tsx
  │     │     │     │     │     │     │     │
  │     │     │     │     │     │     │     ├─→ index.tsx (Home)
  │     │     │     │     │     │     │     │     │
  │     │     │     │     │     │     │     │     ├─→ ScreenContainer
  │     │     │     │     │     │     │     │     ├─→ FlatList
  │     │     │     │     │     │     │     │     │     └─→ TopicCard (multiple)
  │     │     │     │     │     │     │     │     ├─→ FAB Button
  │     │     │     │     │     │     │     │     └─→ FilterSheet Modal
  │     │     │     │     │     │     │     │
  │     │     │     │     │     │     ├─→ add-topic.tsx
  │     │     │     │     │     │     │     │
  │     │     │     │     │     │     │     ├─→ CategoryPicker
  │     │     │     │     │     │     │     ├─→ ConfidenceSelector
  │     │     │     │     │     │     │     └─→ DatePicker
  │     │     │     │     │     │     │
  │     │     │     │     │     │     └─→ topic/[id].tsx
  │     │     │     │     │     │           │
  │     │     │     │     │     │           └─→ Topic details display
```

---

## 🗄️ Data Storage Strategy

### **Current Implementation: AsyncStorage**

```
Device Local Storage
  ↓
AsyncStorage
  ↓
Key-Value Store
  │
  ├─ Key: "@learning_tracker_topics"
  │   Value: JSON Array of Topic objects
  │
  ├─ Key: "@learning_tracker_settings"
  │   Value: User preferences
  │
  └─ Key: "@auth_token"
      Value: Session token (if logged in)
```

### **Why AsyncStorage?**

✅ Offline-first approach  
✅ Fast local access  
✅ No network dependency  
✅ Simple API  
❌ Data sirf ek device par  
❌ No automatic sync

### **Future: Backend Integration**

```
# Agar backend use karni ho:

Frontend                  Backend                 Database
────────                  ───────                 ────────
  User adds topic
     ↓
  trpc.topics.create.useMutation()
     ↓
  HTTP POST ──────→  server/routers.ts
                         ↓
                    topicsRouter.create
                         ↓
                    db.insert(topic)  ──────→  MySQL
                         ↓                         ↓
                    Return ID         ←──────  Saves data
     ↓
  React Query
  auto-updates cache
     ↓
  UI reflects changes
```

---

## 🔐 Authentication Flow (OAuth Integration)

```
User clicks "Login with Google"
  ↓
Frontend → router.push('/oauth/google')
  ↓
Backend → server/_core/oauth.ts
  │
  ├─→ Redirects to Google OAuth
  ↓
User authorizes
  ↓
Google redirects back → /oauth/callback
  ↓
Backend validates token
  ↓
Creates session cookie
  ↓
Redirects to app
  ↓
Frontend → auth token stored
  ↓
Future requests include Authorization header
```

---

## 🧪 Development Workflow

### **Running the App:**

```bash
# Terminal 1: Backend
pnpm dev:server
  ↓
tsx watch server/_core/index.ts
  ↓
Server starts on port 3000
  ↓
Watches for file changes
  ↓
Auto-restarts on code changes

# Terminal 2: Frontend
pnpm dev:metro
  ↓
Expo start --web
  ↓
Metro bundler starts on port 8081
  ↓
Compiles React Native code
  ↓
Live reload enabled
```

### **Alternative: Run both together**

```bash
pnpm dev
  ↓
Concurrently runs:
  ├─→ dev:server (Backend)
  └─→ dev:metro (Frontend)
```

---

## 📊 Performance Optimizations

### **Frontend:**

1. **React Query Caching** - API responses cache hote hain
2. **useMemo/useCallback** - Unnecessary re-renders prevent
3. **FlatList Virtualization** - Only visible items render
4. **Image Optimization** - expo-image use karta hai

### **Backend:**

1. **tRPC Batching** - Multiple requests ek call mein
2. **SuperJSON** - Efficient serialization
3. **Connection Pooling** - Database connections reuse

---

## 🚨 Error Handling

### **Frontend:**

```typescript
try {
  const topics = await getTopics();
  setTopics(topics);
} catch (error) {
  console.error("Failed to load topics:", error);
  // Show error toast to user
}
```

### **Backend:**

```typescript
publicProcedure
  .input(z.object({ id: z.string() }))
  .mutation(async ({ input }) => {
    try {
      return await db.deleteTopic(input.id);
    } catch (error) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to delete topic",
      });
    }
  });
```

---

## 🎯 Summary

### **Key Takeaways:**

1. **Entry Points:**
   - Frontend: `app/_layout.tsx`
   - Backend: `server/_core/index.ts`

2. **Data Flow:**
   - User Input → Component → Storage Layer → AsyncStorage
   - tRPC (optional): Frontend → HTTP → Backend → Database

3. **Navigation:**
   - Expo Router (file-based)
   - `app/` folder structure = routes

4. **Type Safety:**
   - TypeScript everywhere
   - tRPC provides end-to-end type safety

5. **State Management:**
   - React Query (server state)
   - useState + Context (local state)
   - AsyncStorage (persistent data)

---

## 📚 Next Steps to Understand

1. **Explore tRPC**: `lib/trpc.ts` aur `server/routers.ts`
2. **Check Database Setup**: `drizzle/` folder
3. **Study Components**: `components/` folder
4. **Review Types**: `types/index.ts`

---

**Happy Learning! 🚀**

Koi specific file ya concept samajhna ho to pooch sakte ho!
