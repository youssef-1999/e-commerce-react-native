# e-commerce-react-native

A mobile shopping app built with React Native and TypeScript on top of the Route e-commerce API. Browse categories and products, search, save favourites, manage a cart, and sign in to an account.

## What it does

- Registration and login, with the auth token stored in AsyncStorage and attached to every request.
- Home tab with an animated product carousel, a category strip, and a paginated product list.
- Search bar over the catalogue.
- Wishlist: add and remove products through the API.
- Cart state handled with Redux Toolkit.
- Bottom tab navigation with React Navigation.
- Reusable form, size, and quantity components.

## Stack

React Native 0.88, React 19, TypeScript, Redux Toolkit, React Navigation (native stack and bottom tabs), axios, react-native-reanimated and reanimated-carousel, react-native-svg, react-native-toast-message, AsyncStorage.

## API

The app uses the public Route e-commerce API at `https://ecommerce.routemisr.com/api/v1`. The base URL and the token interceptor live in `src/core/ApiClients.tsx`. There is no backend in this repo.

## Run locally

Node 20 or newer, JDK 17, and Android Studio with an emulator (or Xcode with CocoaPods on macOS).

```bash
npm install
npm start          # Metro bundler
npm run android    # or: npm run ios
```

On iOS, install the pods first:

```bash
cd ios && bundle install && bundle exec pod install
```

## Structure

`src/core` (API client, colours, text styles, navigation), `src/features/auth`, `src/features/commerce`, `src/features/cart`, `src/model` (TypeScript models), `src/components` (shared UI).
