# nativewindapp

`React Native 0.84.1` 기반의 모바일 앱 프로젝트입니다. 현재 루트 앱은 기본 `NewAppScreen`을 사용하며, `SafeAreaProvider`가 적용되어 있습니다.

## Stack

- React 19
- React Native 0.84.1
- TypeScript
- Jest
- ESLint
- react-native-safe-area-context

## Requirements

- Node.js `>= 22.11.0`
- Xcode / CocoaPods for iOS
- Android Studio and Android SDK for Android

환경 설정은 React Native 공식 문서를 기준으로 맞추는 것이 가장 안전합니다.

- https://reactnative.dev/docs/set-up-your-environment

## Install

```sh
npm install
```

iOS 의존성이 필요한 경우:

```sh
bundle install
bundle exec pod install
```

## Run

Metro 시작:

```sh
npm start
```

Android 실행:

```sh
npm run android
```

iOS 실행:

```sh
npm run ios
```

## Scripts

- `npm start`: Metro 번들러 실행
- `npm run android`: Android 앱 실행
- `npm run ios`: iOS 앱 실행
- `npm test`: Jest 테스트 실행
- `npm run lint`: ESLint 실행

## Project Structure

```text
.
├── App.tsx
├── index.js
├── android/
├── ios/
├── __tests__/
├── babel.config.js
├── jest.config.js
├── metro.config.js
├── package.json
└── tsconfig.json
```

## Entry Point

- `index.js`: React Native 앱 엔트리
- `App.tsx`: 현재 메인 화면 구성

## Current State

- 기본 React Native 템플릿 화면 사용
- `SafeAreaProvider` 적용
- Android / iOS 네이티브 프로젝트 포함

## Test

```sh
npm test
```
