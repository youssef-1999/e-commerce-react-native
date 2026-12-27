import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { TabsParamList } from './types';
import HomeTab from '../../features/commerce/screens/HomeTab';
import FavoritesTab from '../../features/commerce/screens/FavoritesTab';

import HomeBlue from '../../assets/icons/home_blue.svg';
import HomeWhite from '../../assets/icons/home_white.svg';
import CategoryBlue from '../../assets/icons/category_blue.svg';
import CategoryWhite from '../../assets/icons/category_white.svg';
import HeartBlue from '../../assets/icons/heart_blue.svg';
import HeartWhite from '../../assets/icons/heart_white.svg';
import UserBlue from '../../assets/icons/user_blue.svg';
import UserWhite from '../../assets/icons/user_white.svg';
import { AppColors } from '../AppColors';

const Tab = createBottomTabNavigator<TabsParamList>();

// Temporary screens until you build the real ones.
function Placeholder({ title }: { title: string }) {
  return (
    <View style={styles.center}>
      <Text>{title}</Text>
    </View>
  );
}
const CategoriesTab = () => <Placeholder title="Categories" />;

const ProfileTab = () => <Placeholder title="Profile" />;

const ICON_SIZE = 24;
const size = { width: ICON_SIZE, height: ICON_SIZE };

// Icon renderers are defined OUTSIDE the component so React doesn't
// recreate them on every render. `focused` is true when the tab is selected.
type IconProps = { focused: boolean };

// Wraps the icon in a white circle when the tab is selected.
const TabIcon = ({ focused, children }: { focused: boolean; children: React.ReactNode }) => (
  <View style={[styles.iconWrap, focused && styles.iconWrapFocused]}>{children}</View>
);

const homeIcon = ({ focused }: IconProps) => (
  <TabIcon focused={focused}>
    {focused ? <HomeBlue {...size} /> : <HomeWhite {...size} />}
  </TabIcon>
);
const categoryIcon = ({ focused }: IconProps) => (
  <TabIcon focused={focused}>
    {focused ? <CategoryBlue {...size} /> : <CategoryWhite {...size} />}
  </TabIcon>
);
const heartIcon = ({ focused }: IconProps) => (
  <TabIcon focused={focused}>
    {focused ? <HeartBlue {...size} /> : <HeartWhite {...size} />}
  </TabIcon>
);
const userIcon = ({ focused }: IconProps) => (
  <TabIcon focused={focused}>
    {focused ? <UserBlue {...size} /> : <UserWhite {...size} />}
  </TabIcon>
);

export default function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        // Rounded pill-shaped bar
        tabBarStyle: {
          backgroundColor: AppColors.blue,
          height: 64,
          borderTopLeftRadius: 12,
          borderTopRightRadius: 12,
          elevation: 0,
        },
        // Center the icons vertically in the bar
        tabBarItemStyle: {
          height: 64,
          marginTop: 8,
          justifyContent: 'center',
          alignItems: 'center',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeTab}
        options={{ tabBarIcon: homeIcon }}
      />
      <Tab.Screen
        name="Categories"
        component={CategoriesTab}
        options={{ tabBarIcon: categoryIcon }}
      />
      <Tab.Screen
        name="Favorites"
        component={FavoritesTab}
        options={{ tabBarIcon: heartIcon }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileTab}
        options={{ tabBarIcon: userIcon }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconWrapFocused: {
    backgroundColor: '#FFFFFF',
  },
});
