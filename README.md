Here's the complete navigation flow diagram:

```
┌─────────────────────────────────────────────────────────────────┐
│                        App.tsx                                  │
│  GestureHandlerRootView → SafeAreaProvider → <Navigation />     │
└──────────────────────────────┬──────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│               RootNavigator (Drawer)                            │
│              Custom Drawer Content                              │
│  ┌──────────┐   ┌──────────┐  ┌──────────┐                      │
│  │ HomeTabs │   │ Settings │  │  About   │                      │
│  └────┬─────┘   └────┬─────┘  └────┬─────┘                      │
└───────┼──────────────┼─────────────┼────────────────────────────┘
        │              │             │
        │              ▼             ▼
        │     ┌──────────────┐  ┌──────────────┐
        │     │SettingsStack │  │ AboutStack   │
        │     │──────────────│  │──────────────│
        │     │SettingsMain  │  │ AboutMain    │
        │     │[CustomHeader │  │[CustomHeader │
        │     │ [‹ 🚀 title] │  │ [‹ 🚀 title] │
        │     └──────────────┘  └──────────────┘
        │
        ▼
┌─────────────────────────────────────────────────────────────────┐
│                  HomeTabs (Bottom Tab Navigator)                │
│                                                                 │
│  🏠 Home  🔍 Search  ⭐ Favorites  🔔 Alerts  👤 Profile          │
│     │         │           │            │           │            │
└─────┼─────────┼───────────┼────────────┼───────────┼────────────┘
      │         │           │            │           │
      ▼         ▼           ▼            ▼           ▼
┌──────────┐ ┌──────────┐ ┌──────────┐ ┌─────────┐ ┌──────────────┐
│HomeStack │ │SearchStack││FavStack  │ │NotifStack│ │ProfileStack │
│──────────│ │──────────│ │──────────│ │─────────│ │──────────────│
│HomeMain  │ │SearchMain│ │FavMain   │ │NotifMain│ │ProfileMain   │
│[☰ 🚀]    │ │[☰ 🚀]    │ │[☰ 🚀]    │ │[☰ 🚀]   │ │[☰ 🚀]       │
│    │     │ │    │     │ │    │     │ │         │ │    │         │
│    ▼     │ │    ▼     │ │    ▼     │ │         │ │    ▼         │
│ Details  │ │ Details  │ │ Details  │ │         │ │ Details      │
│ [‹ 🚀]   │ │ [‹ 🚀]    │ │ [‹ 🚀]   │ │         │ │ [‹ 🚀]       │
└──────────┘ └──────────┘ └──────────┘ └─────────┘ └──────────────┘
```

### Legend

- **☰** — Drawer toggle (on main/root screens)
- **‹** — Back button (on sub-screens)
- **🚀** — App logo (tap to navigate to Home)

### Navigation Flow

| From | Action | Goes To |
|------|--------|---------|
| Any main screen | Tap ☰ | Opens Drawer |
| Drawer | Tap Home | HomeTabs → Home |
| Drawer | Tap Settings | SettingsStack → SettingsMain |
| Drawer | Tap About | AboutStack → AboutMain |
| Any main screen | Tap card/item | Details screen (within same stack) |
| Details / Settings / About | Tap ‹ | Goes back |
| Any screen | Tap 🚀 logo | Resets to HomeTabs |
| Bottom tabs | Tap tab icon | Switches tab |

### Architecture Layers

1. **Drawer** (root) — app-wide navigation shell
2. **Bottom Tabs** — primary content sections
3. **Native Stacks** — per-tab drill-down + drawer sub-screens
4. **CustomHeader** — unified header on every screen with safe area handling
