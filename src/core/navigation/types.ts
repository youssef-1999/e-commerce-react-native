// The list of screens in the Stack, and what params each one receives.
// `undefined` means the screen takes no params.
export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  MainTabs: undefined;
};

// The list of screens inside the bottom tabs.
export type TabsParamList = {
  Home: undefined;
  Categories: undefined;
  Favorites: undefined;
  Profile: undefined;
};
