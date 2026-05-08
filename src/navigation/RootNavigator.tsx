import React from 'react';
import { Text, View } from 'react-native';
import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';

import { HomeScreen } from '../screens/home/HomeScreen';
import { DetailsScreen } from '../screens/home/DetailsScreen';
import { SearchScreen } from '../screens/search/SearchScreen';
import { FavoritesScreen } from '../screens/favorites/FavoritesScreen';
import { NotificationsScreen } from '../screens/notifications/NotificationsScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { SettingsScreen } from '../screens/settings/SettingsScreen';
import { AboutScreen } from '../screens/about/AboutScreen';
import { CustomDrawerContent } from './CustomDrawerContent';
import { Badge, CustomHeader } from '../components';

// ─── Tab Icon Component ──────────────────────────────────────────────
function TabIcon({
  emoji,
  focused,
}: {
  emoji: string;
  focused: boolean;
  color: string;
}) {
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: focused ? 24 : 22, opacity: focused ? 1 : 0.7 }}>
        {emoji}
      </Text>
    </View>
  );
}

// ─── Home Stack ──────────────────────────────────────────────────────
const HomeStack = createNativeStackNavigator({
  screenOptions: {
    headerShown: false,
  },
  screens: {
    HomeMain: {
      screen: HomeScreen,
      options: {
        headerShown: true,
        header: () => <CustomHeader title="Home" showDrawerToggle />,
      },
    },
    Details: {
      screen: DetailsScreen,
      options: ({ route }) => ({
        headerShown: true,
        header: () => (
          <CustomHeader
            title={
              (route.params as { title: string; id: string })?.title ??
              'Details'
            }
            canGoBack
          />
        ),
      }),
    },
  },
});

// ─── Search Stack ────────────────────────────────────────────────────
const SearchStack = createNativeStackNavigator({
  screenOptions: {
    headerShown: false,
  },
  screens: {
    SearchMain: {
      screen: SearchScreen,
      options: {
        headerShown: true,
        header: () => <CustomHeader title="Search" showDrawerToggle />,
      },
    },
    Details: {
      screen: DetailsScreen,
      options: ({ route }) => ({
        headerShown: true,
        header: () => (
          <CustomHeader
            title={
              (route.params as { title: string; id: string })?.title ??
              'Details'
            }
            canGoBack
          />
        ),
      }),
    },
  },
});

// ─── Favorites Stack ─────────────────────────────────────────────────
const FavoritesStack = createNativeStackNavigator({
  screenOptions: {
    headerShown: false,
  },
  screens: {
    FavoritesMain: {
      screen: FavoritesScreen,
      options: {
        headerShown: true,
        header: () => <CustomHeader title="Favorites" showDrawerToggle />,
      },
    },
    Details: {
      screen: DetailsScreen,
      options: ({ route }) => ({
        headerShown: true,
        header: () => (
          <CustomHeader
            title={
              (route.params as { title: string; id: string })?.title ??
              'Details'
            }
            canGoBack
          />
        ),
      }),
    },
  },
});

// ─── Notifications Stack ─────────────────────────────────────────────
const NotificationsStack = createNativeStackNavigator({
  screenOptions: {
    headerShown: false,
  },
  screens: {
    NotificationsMain: {
      screen: NotificationsScreen,
      options: {
        headerShown: true,
        header: () => <CustomHeader title="Notifications" showDrawerToggle />,
      },
    },
  },
});

// ─── Profile Stack ───────────────────────────────────────────────────
const ProfileStack = createNativeStackNavigator({
  screenOptions: {
    headerShown: false,
  },
  screens: {
    ProfileMain: {
      screen: ProfileScreen,
      options: {
        headerShown: true,
        header: () => <CustomHeader title="Profile" showDrawerToggle />,
      },
    },
    Details: {
      screen: DetailsScreen,
      options: ({ route }) => ({
        headerShown: true,
        header: () => (
          <CustomHeader
            title={
              (route.params as { title: string; id: string })?.title ??
              'Details'
            }
            canGoBack
          />
        ),
      }),
    },
  },
});

// ─── Bottom Tabs ─────────────────────────────────────────────────────
const HomeTabs = createBottomTabNavigator({
  screenOptions: {
    headerShown: false,
    tabBarShowLabel: true,
    tabBarLabelStyle: {
      fontSize: 11,
      fontWeight: '600',
    },
    tabBarStyle: {
      paddingTop: 4,
    },
  },
  screens: {
    Home: {
      screen: HomeStack,
      options: {
        title: 'Home',
        tabBarIcon: ({ focused, color }) => (
          <TabIcon emoji="🏠" focused={focused} color={color} />
        ),
      },
    },
    Search: {
      screen: SearchStack,
      options: {
        title: 'Search',
        tabBarIcon: ({ focused, color }) => (
          <TabIcon emoji="🔍" focused={focused} color={color} />
        ),
      },
    },
    Favorites: {
      screen: FavoritesStack,
      options: {
        title: 'Favorites',
        tabBarIcon: ({ focused, color }) => (
          <TabIcon emoji="⭐" focused={focused} color={color} />
        ),
      },
    },
    Notifications: {
      screen: NotificationsStack,
      options: {
        title: 'Alerts',
        tabBarIcon: ({ focused, color }) => (
          <View>
            <TabIcon emoji="🔔" focused={focused} color={color} />
            <Badge count={3} />
          </View>
        ),
      },
    },
    Profile: {
      screen: ProfileStack,
      options: {
        title: 'Profile',
        tabBarIcon: ({ focused, color }) => (
          <TabIcon emoji="👤" focused={focused} color={color} />
        ),
      },
    },
  },
});

// ─── Settings Stack ──────────────────────────────────────────────────
const SettingsStack = createNativeStackNavigator({
  screenOptions: {
    headerShown: false,
  },
  screens: {
    SettingsMain: {
      screen: SettingsScreen,
      options: {
        headerShown: true,
        header: () => <CustomHeader title="Settings" canGoBack />,
      },
    },
  },
});

// ─── About Stack ─────────────────────────────────────────────────────
const AboutStack = createNativeStackNavigator({
  screenOptions: {
    headerShown: false,
  },
  screens: {
    AboutMain: {
      screen: AboutScreen,
      options: {
        headerShown: true,
        header: () => <CustomHeader title="About" canGoBack />,
      },
    },
  },
});

// ─── Root Drawer Navigator ───────────────────────────────────────────
export const RootNavigator = createDrawerNavigator({
  screenOptions: {
    headerShown: false,
    drawerType: 'front',
    swipeEdgeWidth: 50,
  },
  screens: {
    HomeTabs: {
      screen: HomeTabs,
      options: {
        title: 'Home',
        drawerItemStyle: { display: 'none' },
      },
    },
    Settings: {
      screen: SettingsStack,
      options: {
        title: 'Settings',
        drawerItemStyle: { display: 'none' },
      },
    },
    About: {
      screen: AboutStack,
      options: {
        title: 'About',
        drawerItemStyle: { display: 'none' },
      },
    },
  },
}).with(({ Navigator }) => {
  return (
    <Navigator drawerContent={props => <CustomDrawerContent {...props} />} />
  );
});

// ─── Create the navigation component ────────────────────────────────
export const Navigation = createStaticNavigation(RootNavigator);
