# React Native Interview Preparation

Point-wise interview answers for React Native CLI fundamentals through production engineering. The examples assume the project maintains its `android/` and `ios/` native folders. React Native, Hermes, and native-library behavior is version-dependent; verify each example against the application's lockfile and platform setup.

## Table of Contents

1. [React Native Fundamentals](#1-react-native-fundamentals)
2. [Components, Layout, and Navigation](#2-components-layout-and-navigation)
3. [Data, State, and Device Features](#3-data-state-and-device-features)
4. [Architecture and Native Integration](#4-architecture-and-native-integration)
5. [Performance, Builds, and Security](#5-performance-builds-and-security)
6. [Scenarios and Senior Questions](#6-scenarios-and-senior-questions)
7. [Android and iOS Builds and Store Deployment](#7-android-and-ios-builds-and-store-deployment)
8. [Firebase and Push Notifications](#8-firebase-and-push-notifications)
9. [Deep Linking](#9-deep-linking)
10. [Bluetooth and BLE](#10-bluetooth-and-ble)
11. [CLI Development and Native UI](#11-cli-development-and-native-ui)
12. [Architecture, Testing, and Operations](#12-architecture-testing-and-operations)
13. [TypeScript with React Native](#13-typescript-with-react-native)
14. [Practical Coding](#14-practical-coding)

---

## 1. React Native Fundamentals

### Question 1: What is React Native?

**Answer:**
1. React Native is a framework for building mobile applications with React and JavaScript or TypeScript.
2. Its components map to native platform UI rather than rendering the browser DOM.
3. Shared JavaScript can support Android and iOS, while platform-specific behavior and native code may still be necessary.
4. React Native is not simply a WebView containing a web application.
5. Performance and behavior depend on the React Native version, engine, architecture, native dependencies, and device.

### Question 2: How does React Native render native UI without the browser DOM?

**Answer:**
1. React Native uses React's component model with host components rendered through native platform renderers rather than React DOM.
2. Components such as `View`, `Text`, and `Pressable` describe native interface elements rather than HTML tags.
3. The framework communicates with native rendering and modules through its configured architecture; React Native JavaScript is not simply compiled into a standalone native machine-code program.
4. Browser APIs such as `document`, `window`, and `localStorage` are not automatically available in a React Native runtime.
5. Share business logic where appropriate, but use platform-native APIs and test platform behavior separately.

### Question 3: What factors should be evaluated when choosing React Native for a cross-platform app?

**Answer:**
1. Evaluate supported platforms, application requirements, team expertise, and existing investments.
2. Assess library health and whether required native capabilities have maintained integrations.
3. Consider rendering, accessibility, performance, build, and release requirements on target devices.
4. Compare alternatives using a representative proof of concept rather than generic benchmark claims.
5. Include long-term maintenance, upgrades, native ownership, and operational costs in the decision.

### Question 4: What trade-offs should be considered when comparing React Native with Flutter?

**Answer:**
1. React Native commonly uses JavaScript or TypeScript with React concepts; Flutter uses Dart and its own UI framework.
2. Compare the rendering and native-integration models against the application's UI and platform requirements.
3. Assess team expertise, library maturity, accessibility, tooling, build/release workflows, and hiring needs.
4. Benchmark representative screens on target devices instead of relying on general performance claims.
5. Account for long-term upgrades, native-code ownership, and support for required platform APIs.

### Question 5: What are React Native CLI and Expo, and what is a development build?

**Answer:**
1. This project uses the React Native Community CLI workflow, which maintains native Android and iOS project files directly.
2. Expo provides a managed toolchain, modules, and build/update services; it still produces native applications.
3. Expo Go contains a fixed set of native modules and cannot load arbitrary native code added only to a project.
4. A development build is an app binary customized for the project and its native dependencies.
5. In a CLI project, install and configure native modules in the Android/iOS projects and rebuild the app; Expo-specific build services are not required.

### Question 6: What does the React Native project structure contain?

**Answer:**
1. JavaScript or TypeScript source commonly holds screens, components, navigation, and data logic.
2. `android/` and `ios/` contain native projects when present and maintained in the workflow.
3. Assets, tests, configuration, and platform-specific files may be organized separately.
4. A Community CLI project commonly keeps native configuration in `android/` and `ios/`, alongside JavaScript or TypeScript source.
5. The precise structure depends on the React Native version and project conventions.

---

## 2. Components, Layout, and Navigation

### Question 7: What are the core React Native components?

**Answer:**
1. `View` is a general layout container; `Text` displays text.
2. `Image` displays local or remote images; remote images need appropriate dimensions and failure handling.
3. `TextInput` handles text entry; keyboard and accessibility behavior should be considered.
4. `ScrollView` renders its children and suits small finite content.
5. `FlatList` virtualizes long lists; `SectionList` handles grouped data.
6. `Pressable` supports flexible press interactions such as press-in, press-out, and long-press; it is generally preferred for new custom controls.
7. `TouchableOpacity` is a common older touch wrapper that lowers opacity while pressed; `Button` is a simple platform button with fewer styling options.

### Question 8: What are the differences between `Button`, `TouchableOpacity`, and `Pressable`, and when should each be used?

**Answer:**
1. Use React Native's built-in `Button` for a simple action when its platform appearance and limited styling options are sufficient.
2. Use `Pressable` for custom controls that need flexible pressed-state styling or press-in, press-out, and long-press behavior.
3. `TouchableOpacity` reduces opacity while pressed. It remains useful in existing code or for simple fade feedback, but `Pressable` is generally the more flexible choice for new custom controls.
4. For custom `Pressable` or `TouchableOpacity` buttons, provide an appropriate `accessibilityRole`, accessible name, and disabled state.
5. Keep touch targets usable and avoid nesting interactive controls inside one another.

### Question 9: How should reusable React Native components handle platform-specific behavior?

**Answer:**
1. Give a reusable component one clear responsibility and a small, well-named prop interface.
2. Keep the public interface consistent while isolating genuine iOS/Android differences with `Platform` checks or platform-specific files.
3. Preserve native accessibility semantics and expose only the style customization consumers need.
4. Keep business/data-fetching logic separate unless the component is intentionally a screen-level feature.
5. Test behavior and accessibility on both platforms; do not assume one platform's rendering or interaction proves the other works.

### Question 10: How do React Native styles and Flexbox work?

**Answer:**
1. Styles are JavaScript objects, commonly grouped with `StyleSheet.create`.
2. Layout primarily uses Flexbox; the default `flexDirection` is `column`, unlike web Flexbox.
3. Style values are generally numbers or strings appropriate to a property; styles are not CSS text.
4. Many CSS properties and behaviors differ; consult React Native's style reference for the target version.
5. Use `Platform.OS` or platform-specific files only when platform behavior genuinely differs.

**Example**

```jsx
import { StyleSheet, Text, View } from "react-native";

export function Welcome() {
  return (
    <View style={styles.container}>
      <Text>Welcome</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
// Output: "Welcome" appears centered in the available view.
```

### Question 11: How should safe areas be handled?

**Answer:**
1. Safe-area insets prevent important content from overlapping notches, status bars, and home indicators.
2. Many current applications use the maintained `react-native-safe-area-context` package.
3. The built-in React Native `SafeAreaView` has platform and version limitations; check current documentation and project conventions.
4. Apply insets to the correct screen/container rather than adding arbitrary fixed padding.
5. Test on devices with different cutouts, orientations, and system bars.

### Question 12: How does navigation work in React Native?

**Answer:**
1. Navigation libraries commonly support stack, bottom-tab, material-top-tab, and drawer patterns; some navigators require separate packages.
2. A stack models forward/back screen flows; tabs switch top-level sections; drawers expose a side menu.
3. Pass small, serializable route parameters; keep mutable application data in the appropriate state or data layer.
4. Handle initial deep links, links received while the app is running, authentication state, and invalid parameters.
5. Browser `React Router DOM` is not the standard mobile-native navigation solution.
6. Choose and configure a maintained navigation library compatible with the project's React Native version.

**Example using React Navigation**

```jsx
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Button, Text, View } from "react-native";

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  return (
    <View>
      <Button
        title="Open profile"
        onPress={() => navigation.navigate("Profile", { userId: "42" })}
      />
    </View>
  );
}

function ProfileScreen({ route }) {
  return <Text>User: {route.params.userId}</Text>;
}

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
// Output: Home screen opens first; pressing "Open profile" shows "User: 42".
```

This example requires the compatible React Navigation packages and any native setup required by their installed versions.

---

## 3. Data, State, and Device Features

### Question 13: How should authentication, token refresh, and protected navigation be designed?

**Answer:**
1. Treat server-side credential validation as authoritative; never rely on client-side checks to authenticate a user.
2. Send credentials over TLS and never log them.
3. Store refresh credentials only with an appropriate platform-backed secure-storage solution, and clear them on logout.
4. Coordinate concurrent refresh attempts; retry an original request at most once after a successful refresh, and clear invalid session state if refresh fails.
5. Gate authenticated routes in the UI for navigation and user experience, but enforce all access decisions on the server.
6. Avoid logging tokens. A JWT may be signed without being encrypted, and decoding its claims on the client does not make them trusted authorization data.
7. Test expired sessions, offline errors, duplicate submissions, and back navigation.

### Question 14: What are AsyncStorage, secure storage, and local databases used for?

**Answer:**
1. AsyncStorage-style libraries are asynchronous key-value stores for non-secret preferences or cached values; they are not secure vaults.
2. Secure storage libraries use platform-protected mechanisms such as iOS Keychain or Android Keystore-backed facilities.
3. Local databases support structured queries, indexing, and offline persistence.
4. Choose storage based on sensitivity, query needs, encryption, synchronization, backup, and migration requirements.
5. Version and migrate persisted data; handle corrupt, missing, or stale data.

### Question 15: When should a React Native app use SQLite?

**Answer:**
1. Use a relational local database when the app needs structured queries, indexes, transactions, or substantial offline data; AsyncStorage is a key-value store, not a SQL database.
2. Select a maintained React Native SQLite package that supports the project's React Native version, architecture, and Android/iOS targets. Do not copy setup instructions for an obsolete package version.
3. Install and configure its native dependency, open/create the database, and create tables with versioned migrations. Use parameterized queries and transactions for data changes.
4. Design indexes and backup/encryption behavior before shipping persisted data.
5. Keep database access behind a small data layer and test migrations against representative existing user data.

### Question 16: How should `FlatList` pagination and infinite scrolling be implemented and optimized?

**Answer:**
1. Prefer `FlatList` or `SectionList` for large datasets; `ScrollView` eagerly renders all children.
2. Supply stable keys and keep row rendering reasonably cheap.
3. Keep pagination state for page/cursor, in-flight request, and whether more data exists.
4. Guard `onEndReached` against duplicate calls and append/merge results by stable ID.
5. Reset the cursor and data appropriately when filters change or a refresh starts.
6. Tune windowing props only after measuring memory and scroll performance.
7. `FlatList` is shallow-comparison based. If `renderItem` depends on state outside `data`, pass a changing immutable value through `extraData`; also update `data` immutably so the list can detect changes.
8. `FlatList` and `SectionList` are convenient wrappers around `VirtualizedList`; use `VirtualizedList` directly only when its extra flexibility for a custom data source is needed.
9. Prefer cursor pagination when the server supports it; offset pages may shift as records change.
10. Handle pagination errors with a retry path, and do not advance the cursor until the request outcome is known.

### Question 17: What should be considered for images and camera access?

**Answer:**
1. Use appropriately sized image assets; avoid decoding a huge original for a small view.
2. Handle loading, caching, and failed image requests with suitable packages and fallbacks.
3. Camera access requires a compatible native package and explicit platform permissions.
4. Request permission when needed, explain the reason, handle denial/restriction, and follow store privacy rules.
5. Test on physical devices because simulator and emulator camera behavior may differ.
6. For tests, mock the native camera module to test JavaScript states and permission/error handling; use a device or simulator end-to-end test for the actual capture/native integration.

### Question 18: How should runtime permissions be requested?

**Answer:**
1. Request only permissions required for a user-facing feature.
2. Explain the reason in context before prompting where platform guidance and UX call for it.
3. Handle granted, denied, restricted, and permanently blocked states.
4. Provide a clear route to system settings when appropriate; do not repeatedly prompt after denial.
5. Keep permission declarations, privacy disclosures, and actual app behavior consistent.

### Question 19: How should keyboard and network state be handled in React Native?

**Answer:**
1. Keyboard behavior depends on platform, input type, and screen layout; test focus, scrolling, and dismissal on devices.
2. Network connectivity indicators are advisory; a connected device can still fail to reach a service.
3. Use request-level success and error handling rather than treating a connectivity event as proof that an API request will succeed.

### Question 20: How should offline support be implemented?

**Answer:**
1. Define which data can be read offline and how it is cached.
2. Queue offline writes only when product requirements justify it.
3. Use retry with bounded backoff and define conflict resolution.
4. Make server operations idempotent where retries are possible.
5. Show synchronization status and distinguish local pending changes from server-confirmed data.

---

## 4. Architecture and Native Integration

### Question 21: What are the Bridge architecture and New Architecture?

**Answer:**
1. Historically, JavaScript and native code communicated through an asynchronous serialized Bridge.
2. The New Architecture uses JSI-based interoperability and introduces Fabric rendering and TurboModules.
3. Codegen generates native glue from typed specifications.
4. Migration details, defaults, and compatibility vary by React Native version and dependency.
5. Confirm whether the app enables the architecture and whether each native dependency supports it.
6. Do not assume JSI makes all cross-language calls synchronous or eliminates every performance cost.

### Question 22: What are JSI, Fabric, TurboModules, Codegen, and Hermes?

**Answer:**
1. JSI is a C++ interface that allows JavaScript engines to interact with native/C++ facilities.
2. Fabric is React Native's newer rendering architecture.
3. TurboModules are the newer native-module system, designed for typed interfaces and lazy loading.
4. Codegen generates parts of the native integration from a specification.
5. Hermes is a JavaScript engine optimized for React Native use cases; the configured engine can depend on project/version choices.
6. These concepts should be explained against the exact React Native version used by the app.

### Question 23: What are native modules, native components, and native event emitters?

**Answer:**
1. A native module exposes platform functionality to JavaScript.
2. A native component exposes a native UI view to React Native.
3. Android implementations may use Kotlin or Java; iOS implementations may use Swift or Objective-C, depending on architecture and library conventions.
4. Native-to-JavaScript events need a typed contract, lifecycle cleanup, and a defined threading model.
5. JavaScript-to-native calls should validate inputs and surface errors instead of failing silently.
6. Prefer maintained community or platform packages unless custom native behavior is necessary.

### Question 24: How do Android and iOS application lifecycles affect React Native?

**Answer:**
1. Android activities and iOS application scenes have different native lifecycle callbacks.
2. React Native `AppState` provides a cross-platform foreground/background signal, not every native lifecycle detail.
3. Background execution is limited by OS policy and battery controls.
4. Native modules may need to react to lifecycle changes and unregister resources correctly.
5. Test app suspension, resume, process recreation, permissions, and notification flows on real devices.

### Question 25: How should background tasks be handled?

**Answer:**
1. Do not assume JavaScript continues running indefinitely after the app moves to the background.
2. Use platform-supported background scheduling or maintained libraries compatible with the target OS and React Native version.
3. Design tasks to be resumable, idempotent, and tolerant of delays or termination.
4. Request background modes only when they are necessary and permitted by platform policy.
5. Test battery restrictions, force-quit behavior, and operating-system scheduling on devices.
6. Timers may be delayed or suspended while the app is backgrounded; never use `setTimeout` or `setInterval` as a reliable background scheduler. Use an OS-supported background task mechanism for work that must survive suspension.

### Question 26: How do you build an Android or iOS native module?

**Answer:**
1. Define a small typed API and document threading, permission, error, and lifecycle behavior.
2. Implement the Android side with the project's supported Kotlin/Java module conventions.
3. Implement the iOS side with the project's supported Swift/Objective-C conventions.
4. Register or generate the integration according to the active architecture.
5. Test both platform implementations and the JavaScript-facing contract.
6. Validate debug and release builds and document installation requirements.

---

## 5. Performance, Builds, and Security

### Question 27: How do you diagnose and improve React Native performance?

**Answer:**
1. Measure on representative physical devices and release-like builds.
2. Separate JavaScript-thread stalls from UI-thread, layout, image, and native-module bottlenecks.
3. Use profiling tools appropriate to the React Native version and platform.
4. Optimize list rows, reduce unnecessary renders, minimize expensive synchronous work, and size images appropriately.
5. Keep startup work and bundle size under control; inspect actual bundle composition.
6. Verify gains with measurements and guard against regressions.
7. Dropped frames occur when work blocks the UI thread, JavaScript thread, or rendering pipeline past a frame deadline; large lists, expensive layout, image decoding, and excessive updates can contribute.
8. Profile the affected interaction to find the responsible thread and test the fix on lower-end supported hardware.

### Question 28: What are Fastlane, R8/ProGuard, and crash reporting used for?

**Answer:**
1. Fastlane can automate repeatable build, signing, test, and release steps.
2. Android R8 performs shrinking/optimization/obfuscation; keep rules may be required by reflection or native dependencies.
3. Crash reporting should capture release identifiers and symbolicate native crashes and JavaScript stack traces as supported.
4. Scrub personal data and secrets from logs, breadcrumbs, and crash reports.
5. Test the production configuration; debug success does not guarantee release success.

### Question 29: What are OTA updates and CodePush limitations?

**Answer:**
1. OTA systems can deliver compatible JavaScript and assets without a full store release, subject to platform policy and provider behavior.
2. They cannot safely replace arbitrary native binary changes; JS must remain compatible with the installed native binary.
3. Treat the update channel as code distribution: restrict publishing access, use a trusted transport/provider, and verify update integrity/signatures when supported.
4. Use staged rollout, compatibility checks, monitoring, and rollback.
5. Microsoft App Center shut down on March 31, 2025, including its CodePush service; verify the current support, ownership, and store-policy compliance of any alternative before adopting it.
6. Do not assume an OTA update bypasses app-store review rules or makes secrets in JavaScript private.

### Question 30: What are the mobile security best practices?

**Answer:**
1. Enforce authorization on the server; client-side checks are not a security boundary.
2. Use TLS with normal certificate validation and never disable validation to bypass errors.
3. Certificate pinning (sometimes called SSL pinning) has rotation and outage risks; design backup pins and recovery before using it.
4. Keep secrets out of source, logs, URLs, ordinary storage, and the shipped bundle.
5. Use platform-backed secure storage for sensitive credentials and minimize permissions.
6. Root/jailbreak detection is a bypassable risk signal, not a guarantee of security.
7. Biometric checks should gate a protected local operation/key and are not, by themselves, proof of server identity.
8. Android exported components, iOS Keychain configuration, backups, deep links, and privacy disclosures need platform-specific review.

---

## 6. Scenarios and Senior Questions

### Question 31: A release crashes but debug works. How do you investigate?

**Answer:**
1. Record OS, device, app version, engine, architecture, and release configuration.
2. Inspect symbolicated native crash reports and JavaScript stack traces.
3. Compare release environment values, minification/keep rules, permissions, and native dependencies.
4. Reproduce with the release build locally or in a test distribution.
5. Mitigate safely, add regression coverage, and verify rollout and crash-rate recovery.

### Question 32: What is a senior-level approach to architecture or migration work?

**Answer:**
1. Clarify constraints, measurable goals, dependencies, and rollout risk.
2. Inventory native modules and confirm architecture compatibility before migration.
3. Pilot on representative functionality and automate builds and tests.
4. Migrate incrementally with telemetry and rollback capability.
5. Communicate trade-offs, ownership, and operational impact to the team.

## 7. Android and iOS Builds and Store Deployment

### Question 33: How do you create Android and iOS builds for a React Native app?

**Answer:**
1. This guide assumes a React Native Community CLI project with native `android/` and `ios/` directories.
2. Before a release build, set the app's display name, Android `applicationId`, iOS bundle identifier, version, environment configuration, icons, permissions, and signing credentials. Keep signing keys and passwords out of source control.
3. Android releases can use signed APKs for direct distribution or testing; Google Play normally uses an Android App Bundle (AAB). iOS releases use a signed archive and can be exported as an IPA through Xcode or CI tooling. Android flavors and iOS schemes can separate build variants and configuration.
4. For a Community CLI Android release, build an AAB for Google Play:

   ```powershell
   npx react-native build-android --mode=release
   # Output: a release AAB, normally at android/app/build/outputs/bundle/release/app-release.aab
   ```

   On Windows, the Gradle task can also be run directly:

   ```powershell
   Set-Location android
   .\gradlew.bat bundleRelease
   # Output: app/build/outputs/bundle/release/app-release.aab
   ```

5. Configure an Android upload key and sign the release artifact. With Play App Signing, Google Play manages the app-signing key while the developer protects the upload key. Test the signed build, not only a debug build.
6. On macOS, open the `.xcworkspace`, select the app's scheme and a generic iOS device, configure signing/team and bundle ID, then choose **Product > Archive**. Upload the archive from Xcode Organizer.
7. This project cannot produce a local iOS archive from Windows; use a Mac or macOS CI runner for iOS builds and App Store uploads.
8. An iOS development or simulator build is not an App Store release. A production archive must use distribution signing and satisfy Apple's current submission requirements.
9. Use the [React Native Android release guide](https://reactnative.dev/docs/signed-apk-android) for project-specific signing and build details.

### Question 34: How do you deploy an Android app to Google Play?

**Answer:**
1. Create a Google Play Console developer account and an app record. Complete the app's store listing, contact details, privacy policy where applicable, content rating, target audience, and Data safety declarations.
2. Set a unique package/application ID and increment `versionCode` for every uploaded Android release. The user-facing version name is separate.
3. Generate and securely retain the upload key. Configure Play App Signing when creating the app, and never commit keystores or credentials to the repository.
4. Build and test a signed AAB. Verify the release on supported Android versions and hardware; validate permissions, purchase flows, deep links, and production service configuration.
5. Upload the AAB to an internal or closed testing track first. Add testers and review pre-launch reports and crashes before considering production.
6. Review Play Console warnings and policy declarations. Submit the release for review; Google may require additional testing or account verification depending on the account and current policies.
7. After testing, promote the signed AAB through Play Console to the intended release track and use a staged rollout when appropriate.
8. Monitor crashes and Android vitals, and halt or roll back the rollout if a serious regression appears. See [Google Play Console setup](https://support.google.com/googleplay/android-developer/answer/9859152).

### Question 35: How do you deploy an iOS app to the Apple App Store?

**Answer:**
1. Enroll in the Apple Developer Program, create the app's App ID and bundle identifier, and configure distribution signing. Add required capabilities, such as Push Notifications, before building.
2. Create the app record in App Store Connect. Provide the required name, description, screenshots, age rating, privacy details, export-compliance answers, support information, and review notes.
3. Increment the app version and build number for the release. On macOS, create a signed archive from the CLI project's Xcode workspace. Replace `MyApp` with the actual workspace and scheme names:

   ```sh
   mkdir -p build
   xcodebuild -workspace ios/MyApp.xcworkspace -scheme MyApp -configuration Release -destination "generic/platform=iOS" -archivePath build/MyApp.xcarchive archive
   # Output: build/MyApp.xcarchive
   ```

4. Upload the archive to App Store Connect using Xcode Organizer or Transporter on macOS.
5. Wait for processing, then use TestFlight for internal or external testing as appropriate. Resolve any processing, compliance, or review issues before requesting App Review.
6. Select the processed build in the App Store version record, complete required metadata, and submit it for App Review. Uploading a build does **not** publish the app; Apple must review it and the developer must release it manually or use the chosen automatic release option.
7. Monitor review status, crashes, and user feedback after release. For current requirements, see [App Store Connect: upload a build](https://developer.apple.com/help/app-store-connect/manage-builds/upload-builds/).

## 8. Firebase and Push Notifications

### Question 36: What is Firebase, and how do you integrate it into a React Native app?

**Answer:**
1. Firebase is Google's app-development platform. Depending on the product selected, it can provide services such as Authentication, Cloud Firestore, Analytics, Crashlytics, and Firebase Cloud Messaging (FCM).
2. Create a Firebase project and register a separate Android app ID and iOS bundle ID that exactly match the native app identifiers. Download the platform configuration files and add them using the integration guide for the chosen React Native setup.
3. For native Firebase features in this Community CLI project, React Native Firebase is a common option. Install `@react-native-firebase/app` and only the service modules needed, then follow their Gradle and CocoaPods setup guides and rebuild the native app.
4. Put `google-services.json` in `android/app/`; add `GoogleService-Info.plist` to the iOS app target in Xcode. Enable the Google Services Gradle plugin as required by the installed React Native Firebase version. Check package/version compatibility before upgrading. In particular, React Native Firebase v26 and later requires the New Architecture for native-bridge packages.
5. Firebase client configuration identifies the project but is not a substitute for authorization. Enforce access with Firebase Authentication and Security Rules. Never put service-account keys or Admin SDK credentials in a mobile app.
6. The native app uses the configured default Firebase app; for example, with React Native Firebase:

   ```javascript
   import { getApp } from '@react-native-firebase/app';

   const app = getApp();
   console.log(app.name);
   // Output: "[DEFAULT]" when the native Firebase app is configured
   ```

7. A small Cloud Firestore example using the React Native Firebase modular API:

   ```javascript
   import { doc, getFirestore, setDoc } from '@react-native-firebase/firestore';

   async function saveProfile() {
     const profileRef = doc(getFirestore(), 'profiles', 'user-42');
     await setDoc(profileRef, { displayName: 'Asha' });
     console.log('Profile saved');
   }

   saveProfile().catch(error => console.error('Profile save failed:', error));
   // Output: "Profile saved" after the Firestore write resolves
   ```

   Enable Firestore and configure its Security Rules before using this pattern; never rely on client-side checks to protect records.
8. Use React Native Firebase for the native Firebase integration in this CLI project, and avoid mixing it with the Firebase JavaScript SDK without a specific need. Follow the [React Native Firebase installation guide](https://rnfirebase.io/) and its [v26 migration guide](https://rnfirebase.io/migrating-to-v26).

### Question 37: How do push notifications work, and how do you implement them?

**Answer:**
1. A push notification is sent by a trusted server through a provider such as FCM for Android or APNs for iOS. The operating system may display it while the app is backgrounded; when the app is foregrounded, the app can decide how to present it.
2. In this CLI project, use React Native Firebase Messaging with FCM. FCM delivers to Android and routes iOS messages through APNs; configure the Firebase Android/iOS apps and credentials rather than an Expo push service.
3. Install `@react-native-firebase/messaging` alongside the app module, complete the native Android and iOS setup, and rebuild. For the current Installation ID registration path, enable `messaging_installation_id_enabled` under `react-native` in the root `firebase.json`; follow the version-specific guide if you instead use the deprecated FCM-token APIs.
4. On Android 13 and later, verify the merged manifest declares and request the `POST_NOTIFICATIONS` runtime permission. On iOS, enable Push Notifications, upload an APNs authentication key to Firebase, request user permission, and enable Background Modes (Background fetch and Remote notifications) for background message handling.
5. Request permission before showing notification UI. This example uses `react-native-permissions` for iOS and React Native's built-in API for Android; install and configure `react-native-permissions` if using the iOS branch:

   ```javascript
   import { PermissionsAndroid, Platform } from 'react-native';
   import { requestNotifications } from 'react-native-permissions';

   export async function requestPushPermission() {
     if (Platform.OS === 'ios') {
       const { status } = await requestNotifications(['alert', 'badge', 'sound']);
       return status === 'granted' || status === 'provisional';
     }

     if (Platform.OS === 'android' && Number(Platform.Version) >= 33) {
       const result = await PermissionsAndroid.request(
         PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
       );
       return result === PermissionsAndroid.RESULTS.GRANTED;
     }

     return true;
   }

   // Output: true when notifications are authorized; false when the user denies permission
   ```

6. With current React Native Firebase, subscribe to the Installation ID callback and register the app instance. Save the ID using a promise-returning request to your authenticated backend, associate it with the signed-in user, and update it when the callback fires again. The callback value is the identifier expected by the current RNFirebase server-integration path:

   ```javascript
   import {
     getMessaging,
     onRegistered,
     register,
   } from '@react-native-firebase/messaging';

   export async function registerForRemoteMessages(saveInstallationId) {
     const messaging = getMessaging();
     const unsubscribe = onRegistered(messaging, installationId => {
       saveInstallationId(installationId).catch(error => {
         console.error('Could not sync messaging registration:', error);
       });
     });

     try {
       await register(messaging);
     } catch (error) {
       unsubscribe();
       throw error;
     }

     return unsubscribe;
   }

   // Output: saveInstallationId receives the registered Firebase Installation ID
   ```

7. Handle foreground, background, and quit states separately. Register the background handler in the app entry file before `AppRegistry.registerComponent`; in the foreground, use `onMessage` and decide whether to update the UI or display a local notification. Handle taps with `onNotificationOpenedApp` and `getInitialNotification`, then route through the app's navigation/deep-link layer.

   Foreground listener:

   ```javascript
   import { getMessaging, onMessage } from '@react-native-firebase/messaging';

   export function subscribeToForegroundMessages(handleMessage) {
     return onMessage(getMessaging(), async remoteMessage => {
       handleMessage(remoteMessage);
     });
   }

   // Output: handleMessage receives each message delivered while the app is foregrounded
   ```

   Handle notification taps, including a tap that cold-started the app:

   ```javascript
   import {
     getInitialNotification,
     getMessaging,
     onNotificationOpenedApp,
   } from '@react-native-firebase/messaging';

   export async function subscribeToNotificationTaps(openRouteFromMessage) {
     const messaging = getMessaging();
     const unsubscribe = onNotificationOpenedApp(messaging, remoteMessage => {
       openRouteFromMessage(remoteMessage.data);
     });
     const initialMessage = await getInitialNotification(messaging);
     if (initialMessage) {
       openRouteFromMessage(initialMessage.data);
     }
     return unsubscribe;
   }

   // Output: taps route to the intended screen both from a running app and from a cold start
   ```

8. Example background handler in `index.js`:

   ```javascript
   import {
     getMessaging,
     setBackgroundMessageHandler,
   } from '@react-native-firebase/messaging';

   setBackgroundMessageHandler(getMessaging(), async remoteMessage => {
     console.log('Background message received:', remoteMessage.messageId);
   });

   // Output: the handler processes eligible messages while the app is backgrounded or quit
   ```

9. Send from a trusted backend initialized with the Firebase Admin SDK. Keep service-account credentials off the device; load registered IDs from your database and send only small, non-sensitive payloads. This example follows the current RNFirebase Installation ID server-integration path:

   ```javascript
   import { getMessaging } from 'firebase-admin/messaging';

   async function sendOrderNotification(installationIds) {
     const result = await getMessaging().sendEachForMulticast({
       tokens: installationIds,
       notification: {
         title: 'Order update',
         body: 'Your order has shipped.',
       },
       data: {
         screen: 'OrderDetails',
         orderId: '42',
       },
     });
     console.log(`Accepted: ${result.successCount}; failed: ${result.failureCount}`);
   }

   // Call with registered IDs loaded from the backend database (up to 500 per multicast request).
   // Output: counts of messages accepted and rejected by FCM
   ```

10. Notification delivery is not guaranteed. Handle ID rotation and logout (unregister the app instance when appropriate), inspect send failures, test on physical devices, and fetch authoritative data from the backend after a tap. See [React Native Firebase Messaging](https://rnfirebase.io/messaging/usage), [RNFirebase server integration](https://rnfirebase.io/messaging/server-integration), [iOS messaging setup](https://rnfirebase.io/messaging/usage/ios-setup), and [FCM documentation](https://firebase.google.com/docs/cloud-messaging).

## 9. Deep Linking

### Question 38: What is deep linking, and how do you support it in React Native?

**Answer:**
1. A deep link opens a specific screen or resource in an app. A **custom URL scheme** (for example, `shopapp://orders/42`) is easy to configure but is not verified ownership of a domain.
2. **Android App Links** and **iOS Universal Links** use HTTPS URLs and domain association files to verify that the app is authorized to handle that domain. Configure Android intent filters plus `assetlinks.json`, and iOS Associated Domains plus an `apple-app-site-association` file served by the domain.
3. Configure both cold starts (the app was closed) and warm starts (the app is already running). React Navigation's `linking` integration handles initial URLs and subsequent URL events when configured on `NavigationContainer`.
4. In a Community CLI project, register a custom scheme in Android's `AndroidManifest.xml` intent filter and iOS URL Types in Xcode. Ensure the iOS AppDelegate forwards URLs to React Native Linking as required by the project's React Native version. For verified HTTPS links, configure Android intent filters plus `assetlinks.json`, and iOS Associated Domains plus the `apple-app-site-association` file. Rebuild the native app after changing these settings.
5. Example React Navigation setup:

   ```javascript
   const linking = {
     prefixes: ['shopapp://', 'https://links.example.com'],
     config: {
       screens: {
         Home: '',
         OrderDetails: 'orders/:orderId',
       },
     },
   };

   export function App() {
     return (
       <NavigationContainer linking={linking}>
         <RootNavigator />
       </NavigationContainer>
     );
   }

   // Output: shopapp://orders/42 opens OrderDetails with route.params.orderId === "42"
   ```

6. Validate route parameters and authorization before showing protected data. Treat incoming URLs as untrusted input; do not use a link alone as proof of identity or payment.
7. Test a URL with the app installed, app closed, app open, signed out, and on an unknown route. For a custom scheme on Android, for example:

   ```powershell
   adb shell am start -W -a android.intent.action.VIEW -d "shopapp://orders/42" com.example.app
   # Output: Android launches the app and routes to order 42 when the scheme is registered
   ```

8. For APIs and navigation configuration, see [React Native Linking](https://reactnative.dev/docs/linking) and [React Navigation deep linking](https://reactnavigation.org/docs/deep-linking/).

### Question 39: Android App Links work, but iOS Universal Links do not. How do you troubleshoot?

**Answer:**
1. Confirm the iOS bundle identifier and Team ID match the App ID used in the domain's `apple-app-site-association` file.
2. Verify the Associated Domains entitlement contains the exact `applinks:` domain and is present in the signed provisioning profile.
3. Check that the association file is available over HTTPS at the expected domain/path with valid JSON, correct app identifiers and paths, and no redirect.
4. Reinstall the app after entitlement or association changes and test on a physical device; inspect device logs and navigation/linking setup for the incoming URL.
5. Also test the URL when the app is not installed to confirm the intended website fallback.

## 10. Bluetooth and BLE

### Question 40: What is Bluetooth, and what is the difference between Bluetooth Classic and BLE?

**Answer:**
1. Bluetooth is a short-range wireless technology for exchanging data between nearby devices.
2. Bluetooth Classic is commonly used for continuous, higher-throughput connections such as audio. Bluetooth Low Energy (BLE) is optimized for low-power, intermittent data exchange and is widely used by sensors and accessories.
3. BLE devices expose data through **GATT services** and **characteristics**. A central scans and connects; a peripheral advertises and provides services. Characteristics can be read, written, or monitored for notifications/indications.
4. React Native core does **not** include a Bluetooth API. A native third-party library is required to scan for and communicate with Bluetooth devices.
5. For a React Native CLI app that acts as a BLE central (scans for peripherals and connects to them), `react-native-ble-plx` is one option. It supports BLE scanning, connecting, service/characteristic discovery, reads, writes, and notifications/indications.
6. `react-native-ble-plx` is BLE-only: it does not support Bluetooth Classic or making the phone a BLE peripheral. Confirm the accessory's Bluetooth mode and GATT UUIDs before choosing it; use a different maintained native library if the device requires Classic Bluetooth or peripheral advertising.

### Question 41: How do you implement a BLE connection in a React Native app?

**Answer:**
1. Identify the accessory's BLE services, characteristic UUIDs, security/pairing needs, and expected data format. Test the device with a BLE inspection tool before writing app code.
2. Install `react-native-ble-plx` as a native dependency:

   ```powershell
   npm install react-native-ble-plx
   # Output: package added to package.json and installed in node_modules
   ```

   React Native CLI autolinking handles native registration for supported React Native versions, but you must rebuild the app. For iOS, run `pod install` from the `ios/` directory on macOS, then build with Xcode. This package cannot add Bluetooth support to an already-built app binary.
3. Add platform permissions and descriptions. Android 12 and later require runtime `BLUETOOTH_SCAN` and `BLUETOOTH_CONNECT` permissions for the respective operations. Older Android versions may require location permission for scanning. Only use `neverForLocation` when the app does not derive location from scan results; Android notes that this flag can filter some beacon results.
4. iOS apps must provide `NSBluetoothAlwaysUsageDescription` with a clear reason. Request access through the system flow and handle Bluetooth being disabled or permission being denied.
5. Create one `BleManager` for the app lifecycle. Check adapter state and permissions, scan with a timeout, stop scanning when a device is found or the screen leaves, connect, then discover services and characteristics.
6. Read or write the documented characteristic UUID. Characteristic values are commonly Base64-encoded; decode/encode them using a suitable library and the peripheral's protocol.
7. For live updates, monitor the characteristic and remove the returned subscription when no longer needed. Disconnect on the appropriate lifecycle transition, handle connection loss, and avoid leaving scans or listeners running.
8. Example scan-and-read flow (replace the example UUIDs with those documented by the accessory):

   ```javascript
   import { BleManager } from 'react-native-ble-plx';

   export const bleManager = new BleManager();
   const SERVICE_UUID = '0000180f-0000-1000-8000-00805f9b34fb';
   const CHARACTERISTIC_UUID = '00002a19-0000-1000-8000-00805f9b34fb';

   export function scanForSensor(onFound, onError) {
     let finished = false;
     const stop = () => {
       if (finished) return;
       finished = true;
       clearTimeout(timeout);
       bleManager.stopDeviceScan();
     };
     const timeout = setTimeout(() => {
       stop();
       onError(new Error('BLE scan timed out.'));
     }, 10000);

     bleManager.startDeviceScan(null, null, (error, device) => {
       if (finished) return;
       if (error) {
         stop();
         onError(error);
         return;
       }

       if (device?.name === 'MySensor') {
         stop();
         onFound(device);
       }
     });

     return stop;
   }

   export async function readSensorValue(deviceId) {
     const device = await bleManager.connectToDevice(deviceId);
     try {
       const connected =
         await device.discoverAllServicesAndCharacteristics();
       const characteristic =
         await connected.readCharacteristicForService(
           SERVICE_UUID,
           CHARACTERISTIC_UUID,
         );
       return characteristic.value;
     } finally {
       await bleManager.cancelDeviceConnection(deviceId);
     }
   }

   export function monitorSensor(device, onValue, onError) {
     const subscription = device.monitorCharacteristicForService(
       SERVICE_UUID,
       CHARACTERISTIC_UUID,
       (error, characteristic) => {
         if (error) {
           onError(error);
           return;
         }
         if (characteristic?.value) {
           onValue(characteristic.value);
         }
       },
     );
     return () => subscription.remove();
   }

   // Output: scan stops on match, error, timeout, or cleanup; reads and monitor callbacks return Base64 values
   ```

9. Runtime permission requirements vary with Android OS version and target SDK; request the appropriate permissions before scanning. A simplified Android manifest declaration is:

   ```xml
   <uses-permission android:name="android.permission.BLUETOOTH_SCAN"
       android:usesPermissionFlags="neverForLocation" />
   <uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />
   <uses-permission android:name="android.permission.BLUETOOTH"
       android:maxSdkVersion="30" />
   <uses-permission android:name="android.permission.BLUETOOTH_ADMIN"
       android:maxSdkVersion="30" />
   <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION"
       android:maxSdkVersion="30" />
   <!-- Config result: declares BLE permissions; runtime permission requests are still required. -->
   ```

   Add `ACCESS_FINE_LOCATION` only when required by the supported Android versions and app behavior. Do not declare `neverForLocation` if scan results are used to derive physical location.
10. Request Android runtime permission before scanning. The following simplified helper assumes the app targets Android 12 (API 31) or later; apps with an older target SDK need the matching legacy permission declarations and runtime behavior:

   ```javascript
   import { PermissionsAndroid, Platform } from 'react-native';

   export async function requestBlePermissions() {
     if (Platform.OS !== 'android') {
       return true;
     }

     const permissions =
       Number(Platform.Version) >= 31
         ? [
             'android.permission.BLUETOOTH_SCAN',
             'android.permission.BLUETOOTH_CONNECT',
           ]
         : [PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION];
     const results = await PermissionsAndroid.requestMultiple(permissions);
     return permissions.every(
       permission =>
         results[permission] === PermissionsAndroid.RESULTS.GRANTED,
     );
   }

   // Output: true only when the required Android permissions were granted
   ```

11. Add the iOS usage description to `Info.plist`:

   ```xml
   <key>NSBluetoothAlwaysUsageDescription</key>
   <string>Connect to your nearby sensor to read its measurements.</string>
   <!-- Config result: iOS can explain why the app requests Bluetooth access. -->
   ```

12. Test with the real accessory across supported OS versions, including permission denial, Bluetooth disabled, scan timeout, disconnect/reconnect, malformed data, and app backgrounding. See [Android Bluetooth permissions](https://developer.android.com/develop/connectivity/bluetooth/bt-permissions), [Apple Core Bluetooth](https://developer.apple.com/documentation/corebluetooth), and [react-native-ble-plx](https://github.com/dotintent/react-native-ble-plx).

## 11. CLI Development and Native UI

### Question 42: How do you create and run a React Native Community CLI app?

**Answer:**
1. Install the environment prerequisites for the target: Node.js and Android development tooling for Android; macOS, Xcode, and CocoaPods for local iOS builds.
2. Use the Community CLI initializer; do not install the obsolete global `react-native-cli` package:

   ```sh
   npx @react-native-community/cli@latest init MyApp
   # Output: a new React Native CLI project in the MyApp directory
   ```

3. In the project, start Metro in one terminal and launch the app from a second terminal:

   ```sh
   cd MyApp
   npm start
   # Output: Metro starts and waits for an app connection
   ```

   ```sh
   npm run android
   # Output: the Android app builds and launches on an available emulator/device
   ```

   ```sh
   npm run ios
   # Output: the iOS app builds and launches; run this on macOS with Xcode installed
   ```

4. Watchman is a separate filesystem-watching tool recommended by React Native for improved file watching on supported development environments; the Community CLI does not install it automatically. Follow the [current environment setup guide](https://reactnative.dev/docs/set-up-your-environment) for your operating system.
5. For existing apps, do not rerun project initialization. Follow the version-specific integration and upgrade instructions instead. See [Get Started Without a Framework](https://reactnative.dev/docs/getting-started-without-a-framework).

### Question 43: What is Yoga in React Native?

**Answer:**
1. Yoga is the layout engine React Native uses to calculate component sizes and positions from style constraints.
2. It implements Flexbox-style layout behavior across supported platforms, with React Native-specific defaults such as `flexDirection: 'column'`.
3. Use React Native layout and style APIs rather than assuming browser CSS behavior; verify supported properties in the [React Native style reference](https://reactnative.dev/docs/style).

### Question 44: How should orientation changes and responsive layouts be handled?

**Answer:**
1. Prefer flexible layouts and `useWindowDimensions()` for dimensions that must update when the available window changes.
2. Do not cache `Dimensions.get('window')` once if the component must respond to rotation, split-screen, or window resizing.
3. If the product must lock orientation, configure the native Android/iOS project or a compatible native package; React Native core does not provide one cross-platform orientation-lock setting.
4. Test portrait, landscape, safe areas, keyboard presentation, and large/foldable screens on target devices.

### Question 45: How is a native splash screen implemented?

**Answer:**
1. The operating system displays the launch screen before the JavaScript app is ready, so configure it as a native Android launch theme and iOS launch screen.
2. Keep the native launch screen visually consistent with the first rendered screen to avoid a flash.
3. Hide or transition away from the native splash screen when required startup work is complete; do not use an arbitrary timer as proof that the app is ready.
4. If using a splash-screen package, verify its current native setup, architecture compatibility, and release behavior, then rebuild both platforms.

### Question 46: How do `Modal` and Android hardware back handling work?

**Answer:**
1. React Native's built-in `Modal` renders content above the current screen; use its `onRequestClose` callback to respond to Android's back action while the modal is open.
2. `BackHandler` is Android-only. A listener returns `true` when it consumed the event and `false` to allow another listener or the system default behavior.
3. BackHandler events are not emitted while a React Native `Modal` is open; use `onRequestClose` for that case.
4. Remove event subscriptions on unmount and coordinate custom handling with the navigation library to avoid intercepting normal back navigation.
5. See [Modal](https://reactnative.dev/docs/modal) and [BackHandler](https://reactnative.dev/docs/backhandler).

### Question 47: Which animation APIs are available in React Native?

**Answer:**
1. The built-in `Animated` API is useful for values such as opacity and transforms; the native driver supports only compatible properties, not every layout/style property.
2. `LayoutAnimation` animates the next layout change, such as inserting or removing a row. On Android's Legacy Architecture, its experimental UIManager flag may need enabling; the New Architecture enables it automatically.
3. Reanimated is a third-party option for gesture-driven or complex animations; check its installation and native requirements for the project's version.
4. Measure smoothness on representative devices and avoid doing expensive JavaScript work on every animation frame.
5. See [Animated](https://reactnative.dev/docs/animated) and [LayoutAnimation](https://reactnative.dev/docs/layoutanimation).

### Question 48: How do you write platform-specific React Native code?

**Answer:**
1. Use `Platform.OS` or `Platform.select()` for small differences in logic, styles, or configuration.
2. Use `.ios.js` and `.android.js` file extensions when implementations differ substantially; keep their exported interfaces consistent.
3. Check that third-party native libraries support every target platform and the app's architecture before adding them.
4. Guard access to native modules that are not installed or supported on a platform; a runtime branch alone does not remove a missing native import from the bundle.
5. Build and test both platforms because permission, lifecycle, styling, and native dependency behavior can differ.
6. See [Platform-Specific Code](https://reactnative.dev/docs/platform-specific-code).

### Question 49: What are Fast Refresh, React Native DevTools, and Flipper?

**Answer:**
1. Fast Refresh is the current development feature for applying many JavaScript/component edits quickly. It preserves function-component state when safe, but can reset state or perform a full reload in some cases; it is not a production update mechanism.
2. React Native DevTools is the current debugger for JavaScript, React, network, and performance concerns when supported by the React Native version.
3. Use Android Studio/Logcat and Android Profiler for Android-native issues; use Xcode logs, Instruments, and the memory graph for iOS-native issues. React Native DevTools does not replace native debuggers.
4. Flipper was used by older React Native setups, but should not be assumed to be installed or supported by a current CLI template. Check the project's exact React Native version and dependency setup.
5. See [Fast Refresh](https://reactnative.dev/docs/fast-refresh) and [React Native DevTools](https://reactnative.dev/docs/react-native-devtools).

### Question 50: How do you load a local JSON file and configure environment values?

**Answer:**
1. For static data bundled with the app, import a JSON file through Metro (for example, `import catalog from './catalog.json'`); a network `fetch` is not needed for a bundled file.
2. Use separate build variants/configuration for development, staging, and production endpoints, and validate required configuration during startup or build.
3. Values embedded in a mobile JavaScript bundle or native binary can be extracted. Environment-variable packages do not make API keys or other secrets private.
4. Keep server credentials on a trusted backend and avoid logging configuration values that contain sensitive information.

### Question 51: How do you add a web target to a React Native CLI app?

**Answer:**
1. React Native CLI targets Android and iOS by default; web support requires an additional implementation such as React Native Web and a compatible web bundler/configuration.
2. Map supported React Native primitives to web elements and use `.web.js` or platform abstractions only where behavior differs.
3. Do not assume native modules, permissions, navigation behavior, or platform APIs work on web; check each dependency's support.
4. Test the web bundle and accessibility separately from Android and iOS. See [React Native Web](https://necolas.github.io/react-native-web/).

### Question 52: How do you test accessibility on iOS and Android?

**Answer:**
1. Use native semantic controls and provide appropriate accessibility roles, labels, hints, and state using the platform-supported React Native props.
2. Verify focus order, reading order, dynamic text scaling, contrast, and touch-target size on both platforms.
3. Use VoiceOver on iOS and TalkBack on Android; visual inspection or unit tests alone do not verify assistive-technology behavior.
4. Test accessibility on physical devices and include permission dialogs, modals, navigation, and error feedback in the checks.

## 12. Architecture, Testing, and Operations

### Question 53: How should feature flags be designed for a production app?

**Answer:**
1. Define a safe default for each flag so the app behaves predictably offline or before remote configuration loads.
2. Use server-controlled or remote-configuration values for rollout, and validate values before applying them.
3. Keep authorization and security decisions on the server; a client-side flag only controls presentation and can be changed by a modified client.
4. Include flag ownership, expiry/removal, rollout monitoring, and rollback in the feature lifecycle.

### Question 54: How do you implement real-time updates such as chat messages?

**Answer:**
1. Choose a server-supported transport such as WebSocket, a managed real-time service, or Firebase, based on latency, delivery, offline, and scaling requirements.
2. Authenticate the connection, validate incoming payloads, and reconcile messages with authoritative server state.
3. Handle reconnects with bounded backoff, duplicate events, ordering, app foreground/background transitions, and cleanup when screens or sessions end.
4. Update state immutably and keep typing/presence events ephemeral; persist actual messages according to the product's data model.

### Question 55: How do you manage app-wide themes such as dark mode?

**Answer:**
1. Define design tokens for colors, spacing, and typography, and expose the selected theme through Context or an appropriate shared-state layer.
2. Use the system color scheme when desired and let users override it when product requirements allow.
3. Persist a user's preference as non-sensitive data and initialize it before rendering theme-dependent screens to avoid a visible flash.
4. Keep theme selection separate from authorization state and test contrast, system bars, modals, and native controls in each theme.

### Question 56: How do you avoid blocking the JavaScript thread with heavy computation?

**Answer:**
1. Profile first; expensive parsing, transforms, or synchronous loops can delay JavaScript-driven interactions.
2. The JavaScript runtime processes queued work on its JavaScript thread; long synchronous work can block the event loop and delay input, state updates, or JavaScript-driven rendering.
3. Chunk work that can be spread across frames, use native/JSI libraries with documented threading behavior, or move suitable work to a server.
4. Reanimated worklets are designed for animation/gesture work and are not a general replacement for arbitrary worker threads.
5. Do not assume Node.js `worker_threads` or browser Web Workers exist in a standard React Native runtime.

### Question 57: What should be considered when implementing geofencing and background location?

**Answer:**
1. React Native core does not provide a complete geofencing service; use a maintained native location package or implement platform-native integrations.
2. Request only the foreground/background location permissions needed for the use case and explain them clearly. Android and iOS impose different permission, entitlement, and background-execution requirements.
3. Background location is subject to OS scheduling, battery controls, user settings, and store policy; do not promise exact or continuous delivery.
4. Minimize location collection, protect location data, and test permission denial, battery saver, reboot, force-stop/force-quit, and real-device behavior.

### Question 58: How do you test React Native screens that depend on native modules?

**Answer:**
1. Unit-test JavaScript/business logic with Jest and mock the native module boundary where appropriate.
2. Use React Native Testing Library for user-visible component behavior; use accessibility roles/labels for semantic queries and `testID` when an end-to-end test needs a stable identifier.
3. These JavaScript tests do not prove that the real native module works.
4. Use device/simulator integration or end-to-end tests (for example, Detox or Appium) for permissions, camera capture, navigation, and native UI interactions.
5. Validate hardware-dependent features on physical devices; simulators may not implement the sensor, camera, Bluetooth, or push-notification behavior being tested.
6. Keep mocks faithful to the module contract and maintain at least one test path that exercises the real native integration.

### Question 59: How do you diagnose native memory growth in a React Native app?

**Answer:**
1. Reproduce the issue and compare JavaScript and native memory over repeated navigation, modal open/close, image-heavy, and background/foreground cycles.
2. Use Android Studio Profiler/heap tools and Xcode Instruments/Memory Graph to find retained objects; JavaScript heap tools alone cannot diagnose every native leak.
3. The JavaScript engine can reclaim unreachable JavaScript objects, but native allocations and retained references have their own lifecycles; forcing garbage collection is not a substitute for finding the retaining owner.
4. Clean up timers, event subscriptions, observers, sockets, animation listeners, and native resources when their owner unmounts or the session ends.
5. Large images and unbounded caches can cause memory pressure without being a traditional leak; reduce image dimensions and bound caches.
6. Verify the fix with repeated runs on a release-like build and lower-memory hardware.

### Question 60: How should React Native bundle size and native dynamic features be handled?

**Answer:**
1. Measure the generated Android/iOS artifact and JavaScript bundle before optimizing; identify large assets, dependencies, and startup imports.
2. Remove unused dependencies/assets, resize and compress images, and defer noncritical initialization.
3. React Native's Metro bundling is not automatically equivalent to browser code splitting. Lazy navigation or component initialization does not necessarily create a separately downloadable bundle.
4. If using a bundle-splitting or dynamic-feature system, verify that it supports the exact React Native, Metro, platform, and OTA configuration, and test rollback and native-version compatibility.
5. R8/ProGuard affect Android native artifacts; they do not automatically tree-shake JavaScript.

### Question 61: What is an effective React Native CI/CD pipeline?

**Answer:**
1. Run formatting/lint, type checks, unit tests, and native dependency/build checks on pull requests.
2. Build Android on a configured CI runner with the required JDK, Android SDK, and Gradle setup. Build iOS on a macOS runner with Xcode and CocoaPods.
3. Store signing keys and provisioning credentials in the CI secret store; restrict access and never expose them in logs or untrusted pull-request builds.
4. Publish versioned artifacts to internal testing tracks before production, then monitor crashes and rollout health.
5. Automate repeatable signing and release steps, but retain platform-specific signing, artifact validation, and store-review checks.

### Question 62: How do you structure a monorepo or white-label React Native suite?

**Answer:**
1. Separate app targets from shared packages such as UI, domain logic, API clients, and assets; define clear ownership and stable public interfaces.
2. Use a workspace/monorepo tool only when it solves concrete needs such as dependency sharing, build orchestration, or affected-package CI.
3. Keep native dependencies, autolinking, Metro configuration, and React Native versions consistent across apps; validate each Android and iOS target.
4. For white-label builds, use explicit product flavors/schemes, bundle/package identifiers, assets, and configuration. Do not treat client-side branding or configuration as a security boundary.
5. Test shared packages in each consuming app and automate builds for every shipped variant.

### Question 63: How would you structure a conditional multi-step onboarding flow?

**Answer:**
1. Model the flow as a navigator with explicit steps and a clear completion/exit route.
2. Keep draft answers in screen state or a reducer shared by the onboarding flow; validate before advancing.
3. Derive the next step from the user's answers rather than allowing arbitrary navigation into unavailable steps.
4. Persist completion only after the flow is successfully finished, and handle app termination/resume according to product requirements.
5. Test back navigation, process restart, validation errors, and users who have already completed onboarding.

### Question 64: How should biometric authentication be integrated?

**Answer:**
1. Use a maintained native authentication/secure-storage library compatible with the project's React Native version and architecture.
2. Ask the operating system to verify the user; the app does not receive or store fingerprint or face templates.
3. Use biometrics to unlock a protected local key or credential where appropriate, and define a secure device-credential fallback.
4. Handle cancellation, lockout, unavailable hardware, enrollment changes, and device security settings.
5. Biometrics alone do not authenticate the user to a server; pair them with a secure session design and server-side authorization.

### Question 65: How do you safely migrate persisted AsyncStorage data?

**Answer:**
1. Version the persisted schema and perform deterministic migrations before reading the new shape.
2. Preserve the old value until the migration is validated and committed; handle interrupted migrations and corrupted data.
3. Back up or make recoverable any user-critical data, and test upgrades from every supported prior version.
4. Do not move secrets into AsyncStorage during migration; use platform-backed secure storage for credentials.

### Question 66: How do you support right-to-left (RTL) languages?

**Answer:**
1. Localize text and test the layout with actual RTL locales, not only translated strings in an LTR layout.
2. Prefer logical start/end alignment and Flexbox direction over hard-coded left/right positioning.
3. Use `I18nManager` and platform localization configuration where needed; `forceRTL()` is a development/testing aid and takes effect after app restart.
4. Check icons, gestures, navigation transitions, numbers, mixed-direction text, and accessibility reading order.
5. See [I18nManager](https://reactnative.dev/docs/i18nmanager).

### Question 67: Push notifications work on Android but not iOS. How do you investigate?

**Answer:**
1. Confirm the iOS bundle identifier matches the Firebase app and Apple App ID, and the provisioning profile includes the Push Notifications entitlement.
2. Verify the APNs key is correctly linked to the Firebase project and that the device registered for remote notifications.
3. Request notification permission and test on a physical iOS device; simulator support and behavior vary by OS and toolchain.
4. Distinguish notification display from JavaScript background execution. Check payload type, foreground presentation, Background Modes, and APNs headers for the behavior being tested.
5. Inspect device logs and server send responses, then verify cold-start taps and foreground delivery separately.

### Question 68: How do you migrate a Community CLI app to Expo?

**Answer:**
1. First decide whether migration is necessary. A CLI app can use compatible Expo modules without converting the whole project to a managed workflow.
2. Inventory native modules, custom Android/iOS edits, build variants, push/deep-link setup, and CI before changing project ownership.
3. Check each dependency's Expo config plugin and native compatibility; a module without a plugin may still require native setup or may not fit the target workflow.
4. Migrate incrementally, preserve native configuration, and verify development, signing, release, and OTA behavior on both platforms.
5. Expo does not inherently remove native code or guarantee that every existing native dependency works unchanged. Use the official migration guidance for the chosen Expo SDK.

## 13. TypeScript with React Native

### Question 69: How does TypeScript help in a React Native app, and when do you use `type` or `interface`?

**Answer:**
1. TypeScript adds static checks and editor tooling for component props, navigation parameters, API data, and state; it does not validate network data at runtime.
2. Both `type` and `interface` can describe object shapes. Interfaces support declaration merging and extension; type aliases are useful for unions, primitives, tuples, and composed types.
3. Choose a consistent project convention and validate untrusted API/storage data at runtime even when TypeScript types exist.

### Question 70: How do you type component props, optional values, and state?

**Answer:**
1. Define a props type/interface and mark optional properties with `?`; use `readonly` when a property should not be reassigned through that type.
2. Use literal unions for a fixed set of values (for example, `'primary' | 'secondary'`); enums are another option but are not required for every finite set.
3. Type state from its initial value when inference is sufficient; supply a generic when the initial value is ambiguous, such as `useState<User | null>(null)`.
4. Type refs with the referenced React Native component and `null` initial state where appropriate, for example `useRef<TextInput>(null)`.

### Question 71: What are TypeScript utility types such as `Partial`, `Pick`, `Omit`, and `Record`?

**Answer:**
1. `Partial<T>` makes properties of `T` optional; `Readonly<T>` marks them readonly at compile time.
2. `Pick<T, K>` selects keys, while `Omit<T, K>` removes keys from a type.
3. `Record<K, V>` describes an object whose keys are in `K` and whose values are `V`.
4. Use these types to express form drafts, API views, and lookup maps, but do not assume they clone or freeze runtime objects.

### Question 72: How are generics and type narrowing useful in React Native?

**Answer:**
1. Generics let reusable functions, Hooks, and components preserve the caller's data type instead of falling back to `any`.
2. Narrow union types with runtime checks such as `typeof`, discriminant properties, or explicit null checks before accessing a value.
3. Keep generic APIs constrained and understandable; add runtime validation for data received from servers, storage, or native modules.

### Question 73: How do you type React Navigation route parameters?

**Answer:**
1. Define a root parameter-list type mapping each route name to its parameters or `undefined`.
2. Supply that type to the navigator and use the navigation library's typed screen props or hooks for screen code.
3. Keep route parameters serializable and small; type checking does not validate URLs or data received from outside the application at runtime.
4. Recheck the React Navigation TypeScript guide when upgrading its major version because navigator types can change.

---

## 14. Practical Coding

### Question 74: How should a React Native `FlatList` represent loading, empty, error, and refresh states?

**Answer:**
1. Track data, loading, refreshing, and error states separately.
2. Check HTTP status and display a safe user-facing error.
3. Use stable keys and provide an empty state.
4. Clean up or ignore requests that finish after unmount; production code should also validate response data.

```jsx
import { FlatList, Text } from "react-native";
import { useCallback, useEffect, useRef, useState } from "react";

export function PeopleScreen() {
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const isMounted = useRef(false);

  const loadPeople = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    try {
      const response = await fetch("https://api.example.com/people");
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const result = await response.json();
      if (isMounted.current) setPeople(result);
    } catch (caught) {
      if (isMounted.current) {
        setError(caught instanceof Error ? caught.message : "Request failed");
      }
    } finally {
      if (isMounted.current) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    isMounted.current = true;
    loadPeople();
    return () => {
      isMounted.current = false;
    };
  }, [loadPeople]);

  if (loading) return <Text>Loading...</Text>;
  if (error) return <Text accessibilityRole="alert">Unable to load people.</Text>;

  return (
    <FlatList
      data={people}
      keyExtractor={(person) => String(person.id)}
      renderItem={({ item }) => <Text>{item.name}</Text>}
      refreshing={refreshing}
      onRefresh={() => {
        setError(null);
        loadPeople(true);
      }}
      ListEmptyComponent={<Text>No people found.</Text>}
    />
  );
}
// Output: "Loading..." first, then people rows, the empty message, or a safe error message.
```
