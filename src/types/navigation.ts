export type DetailsParams = {
  title: string;
  id: string;
};

export type HomeStackParamList = {
  HomeMain: undefined;
  Details: DetailsParams;
};

export type SearchStackParamList = {
  SearchMain: undefined;
  Details: DetailsParams;
};

export type FavoritesStackParamList = {
  FavoritesMain: undefined;
  Details: DetailsParams;
};

export type NotificationsStackParamList = {
  NotificationsMain: undefined;
};

export type ProfileStackParamList = {
  ProfileMain: undefined;
  Details: DetailsParams;
};

export type HomeTabsParamList = {
  Home: undefined;
  Search: undefined;
  Favorites: undefined;
  Notifications: undefined;
  Profile: undefined;
};

export type DrawerParamList = {
  HomeTabs: undefined;
  Settings: undefined;
  About: undefined;
};
