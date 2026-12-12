# React Native Interview Preparation

Point-wise interview answers for React Native CLI fundamentals through production engineering. The examples assume the project maintains its `android/` and `ios/` native folders. React Native, Hermes, and native-library behavior is version-dependent; verify each example against the application's lockfile and platform setup.

## Table of Contents

1. [React Native Fundamentals](#1-react-native-fundamentals)
2. [Components, Layout, and Navigation](#2-components-layout-and-navigation)
3. [Data, State, and Device Features](#3-data-state-and-device-features)
4. [Architecture and Native Integration](#4-architecture-and-native-integration)
5. [Performance, Builds, and Security](#5-performance-builds-and-security)
6. [Practical Coding and Scenarios](#6-practical-coding-and-scenarios)
7. [Android and iOS Builds and Store Deployment](#7-android-and-ios-builds-and-store-deployment)
8. [Firebase and Push Notifications](#8-firebase-and-push-notifications)
9. [Deep Linking](#9-deep-linking)
10. [Bluetooth and BLE](#10-bluetooth-and-ble)

---

## 1. React Native Fundamentals

### Question: What is React Native?

**Answer:**
1. React Native is a framework for building mobile applications with React and JavaScript or TypeScript.
2. Its components map to native platform UI rather than rendering the browser DOM.
3. Shared JavaScript can support Android and iOS, while platform-specific behavior and native code may still be necessary.
4. React Native is not simply a WebView containing a web application.
5. Performance and behavior depend on the React Native version, engine, architecture, native dependencies, and device.

### Question: How does React Native render an interface without the browser DOM?

**Answer:**
1. React Native uses React component concepts with host components that represent platform-native UI.
2. Components such as `View`, `Text`, and `Pressable` describe native interface elements rather than HTML tags.
3. The framework communicates with native platform rendering and modules using its configured architecture.
4. Browser APIs such as `document`, `window`, and `localStorage` are not automatically available in a React Native runtime.

### Question: What factors should be evaluated when choosing React Native for a cross-platform app?

**Answer:**
1. Evaluate supported platforms, application requirements, team expertise, and existing investments.
2. Assess library health and whether required native capabilities have maintained integrations.
3. Consider rendering, accessibility, performance, build, and release requirements on target devices.
4. Compare alternatives using a representative proof of concept rather than generic benchmark claims.
5. Include long-term maintenance, upgrades, native ownership, and operational costs in the decision.

### Question: What trade-offs should be considered when comparing React Native with Flutter?

**Answer:**
1. React Native commonly uses JavaScript or TypeScript with React concepts; Flutter uses Dart and its own UI framework.
2. Compare the rendering and native-integration models against the application's UI and platform requirements.
3. Assess team expertise, library maturity, accessibility, tooling, build/release workflows, and hiring needs.
4. Benchmark representative screens on target devices instead of relying on general performance claims.
5. Account for long-term upgrades, native-code ownership, and support for required platform APIs.

### Question: What are React Native CLI and Expo, and what is a development build?

**Answer:**
1. This project uses the React Native Community CLI workflow, which maintains native Android and iOS project files directly.
2. Expo provides a managed toolchain, modules, and build/update services; it still produces native applications.
3. Expo Go contains a fixed set of native modules and cannot load arbitrary native code added only to a project.
4. A development build is an app binary customized for the project and its native dependencies.
5. In a CLI project, install and configure native modules in the Android/iOS projects and rebuild the app; Expo-specific build services are not required.

### Question: What does the React Native project structure contain?

**Answer:**
1. JavaScript or TypeScript source commonly holds screens, components, navigation, and data logic.
2. `android/` and `ios/` contain native projects when present and maintained in the workflow.
3. Assets, tests, configuration, and platform-specific files may be organized separately.
4. A Community CLI project commonly keeps native configuration in `android/` and `ios/`, alongside JavaScript or TypeScript source.
5. The precise structure depends on the React Native version and project conventions.

---

## 2. Components, Layout, and Navigation

### Question: What are the core React Native components?

**Answer:**
1. `View` is a general layout container; `Text` displays text.
2. `Image` displays local or remote images; remote images need appropriate dimensions and failure handling.
3. `TextInput` handles text entry; keyboard and accessibility behavior should be considered.
4. `ScrollView` renders its children and suits small finite content.
5. `FlatList` virtualizes long lists; `SectionList` handles grouped data.
6. `Pressable` supports flexible press interactions and is generally preferred for new custom controls.
7. `TouchableOpacity` remains used in existing applications; `Button` is a simple platform button with fewer styling options.

### Question: How do you design reusable React Native components?

**Answer:**
1. Give a reusable component one clear responsibility and a small, well-named prop interface.
2. Keep business/data fetching logic separate unless the component is intentionally a screen-level feature.
3. Preserve platform accessibility semantics and allow style customization only where consumers need it.
4. Avoid prop APIs that expose every internal implementation detail.
5. Test the component's behavior, loading/error states, and accessibility independently.

### Question: How do React Native styles and Flexbox work?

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

### Question: How should safe areas be handled?

**Answer:**
1. Safe-area insets prevent important content from overlapping notches, status bars, and home indicators.
2. Many current applications use the maintained `react-native-safe-area-context` package.
3. The built-in React Native `SafeAreaView` has platform and version limitations; check current documentation and project conventions.
4. Apply insets to the correct screen/container rather than adding arbitrary fixed padding.
5. Test on devices with different cutouts, orientations, and system bars.

### Question: How does navigation work in React Native?

**Answer:**
1. Navigation libraries commonly support stack, tab, and drawer patterns.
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

### Question: How are Hooks and state used in React Native?

**Answer:**
1. React Hook rules apply: call Hooks at the top level and in the same order on every render.
2. Use `useState` for local UI state and `useReducer` for more structured state transitions.
3. Use `useEffect` to synchronize with external systems and clean up timers, listeners, and subscriptions.
4. Use `useRef` for mutable values that should not trigger a render; `useWindowDimensions` provides responsive window measurements.
5. Use `useMemo` and `useCallback` only when there is a measured or concrete identity need.
6. Context, Redux Toolkit, or another state library may be appropriate for genuinely shared state.

### Question: How should API calls be integrated?

**Answer:**
1. `fetch` is available in many React Native runtimes; check `response.ok` because HTTP error statuses do not normally reject the promise.
2. Axios provides configured clients and interceptors; verify dependency compatibility with the native runtime.
3. Model loading, success, empty, and error states explicitly.
4. Validate response data; do not assume the server always returns the documented shape.
5. Handle cancellation or ignore stale results on unmount and when queries change.
6. Encode dynamic URL components, use TLS, and do not put credentials in URLs or logs.
7. `GET` reads; `POST` creates/submits; `PUT` replaces; `PATCH` partially updates; and `DELETE` removes, according to the server's contract.
8. Axios request interceptors can attach shared headers; response interceptors can normalize errors, but refresh logic must avoid infinite retries and coordinate concurrent requests.

**Example**

```js
export async function getUser(userId, signal) {
  const response = await fetch(
    `https://api.example.com/users/${encodeURIComponent(userId)}`,
    { signal, headers: { Accept: "application/json" } }
  );
  if (!response.ok) throw new Error(`Request failed with HTTP ${response.status}`);
  return response.json();
}
// Output: resolves to parsed user JSON on a successful response; rejects on network or HTTP failure.
```

Check `AbortController` support in the app's React Native/Hermes version and networking stack before relying on cancellation.

### Question: How should authentication and token refresh be designed?

**Answer:**
1. Use TLS and keep authorization decisions on the server.
2. Protect refresh credentials with platform-backed secure storage through a maintained library.
3. Do not store sensitive tokens in ordinary preferences or hard-code secrets in the bundle.
4. Coordinate concurrent refresh attempts so many failed requests do not create a refresh storm.
5. Retry an original request at most once after successful refresh; clear invalid session state if refresh fails.
6. Avoid logging tokens and avoid treating client-side role checks as access control.
7. A JWT may be signed without being encrypted; decoding claims on the client does not make them trusted authorization data.

### Question: What are AsyncStorage, secure storage, and local databases used for?

**Answer:**
1. AsyncStorage-style libraries are asynchronous key-value stores for non-secret preferences or cached values; they are not secure vaults.
2. Secure storage libraries use platform-protected mechanisms such as iOS Keychain or Android Keystore-backed facilities.
3. Local databases support structured queries, indexing, and offline persistence.
4. Choose storage based on sensitivity, query needs, encryption, synchronization, backup, and migration requirements.
5. Version and migrate persisted data; handle corrupt, missing, or stale data.

### Question: How do you manage forms and validation?

**Answer:**
1. Validate required fields, formats, and cross-field rules at appropriate times (for example, on submit or blur).
2. Treat server-side validation as authoritative and present server errors safely.
3. Prevent duplicate submission and expose loading state.
4. Use labels, accessible validation feedback, and appropriate keyboard types.
5. Test keyboard interactions and layout on both Android and iOS.

### Question: How should `FlatList`, pagination, and pull-to-refresh be optimized?

**Answer:**
1. Prefer `FlatList` or `SectionList` for large datasets; `ScrollView` eagerly renders all children.
2. Supply stable keys and keep row rendering reasonably cheap.
3. Keep pagination state for page/cursor, in-flight request, and whether more data exists.
4. Guard `onEndReached` against duplicate calls and append/merge results by stable ID.
5. Reset the cursor and data appropriately when filters change or a refresh starts.
6. `refreshing` and `onRefresh` implement pull-to-refresh for `FlatList`.
7. Tune windowing props only after measuring memory and scroll performance.

### Question: What should be considered for images and camera access?

**Answer:**
1. Use appropriately sized image assets; avoid decoding a huge original for a small view.
2. Handle loading, caching, and failed image requests with suitable packages and fallbacks.
3. Camera access requires a compatible native package and explicit platform permissions.
4. Request permission when needed, explain the reason, handle denial/restriction, and follow store privacy rules.
5. Test on physical devices because simulator and emulator camera behavior may differ.

### Question: How should runtime permissions be requested?

**Answer:**
1. Request only permissions required for a user-facing feature.
2. Explain the reason in context before prompting where platform guidance and UX call for it.
3. Handle granted, denied, restricted, and permanently blocked states.
4. Provide a clear route to system settings when appropriate; do not repeatedly prompt after denial.
5. Keep permission declarations, privacy disclosures, and actual app behavior consistent.

### Question: How are AppState, keyboard, network, deep links, and notifications handled?

**Answer:**
1. `AppState` reports foreground/background changes, but does not guarantee background JavaScript will run indefinitely.
2. Keyboard behavior depends on platform, input type, and screen layout; test focus, scrolling, and dismissal on devices.
3. Network connectivity indicators are advisory; a connected device can still fail to reach a service.
4. Deep links need URL validation and handling for both cold start and an already-running app.
5. Push notifications commonly involve APNs on iOS and FCM on Android; permissions, token refresh, foreground delivery, and navigation are separate concerns.
6. Background work is constrained by each OS and requires platform-supported scheduling.

### Question: How should offline support be implemented?

**Answer:**
1. Define which data can be read offline and how it is cached.
2. Queue offline writes only when product requirements justify it.
3. Use retry with bounded backoff and define conflict resolution.
4. Make server operations idempotent where retries are possible.
5. Show synchronization status and distinguish local pending changes from server-confirmed data.
6. Do not treat a connectivity event as proof that an API request will succeed.

---

## 4. Architecture and Native Integration

### Question: What are the Bridge architecture and New Architecture?

**Answer:**
1. Historically, JavaScript and native code communicated through an asynchronous serialized Bridge.
2. The New Architecture uses JSI-based interoperability and introduces Fabric rendering and TurboModules.
3. Codegen generates native glue from typed specifications.
4. Migration details, defaults, and compatibility vary by React Native version and dependency.
5. Confirm whether the app enables the architecture and whether each native dependency supports it.
6. Do not assume JSI makes all cross-language calls synchronous or eliminates every performance cost.

### Question: What are JSI, Fabric, TurboModules, Codegen, and Hermes?

**Answer:**
1. JSI is a C++ interface that allows JavaScript engines to interact with native/C++ facilities.
2. Fabric is React Native's newer rendering architecture.
3. TurboModules are the newer native-module system, designed for typed interfaces and lazy loading.
4. Codegen generates parts of the native integration from a specification.
5. Hermes is a JavaScript engine optimized for React Native use cases; the configured engine can depend on project/version choices.
6. These concepts should be explained against the exact React Native version used by the app.

### Question: What are native modules, native components, and native event emitters?

**Answer:**
1. A native module exposes platform functionality to JavaScript.
2. A native component exposes a native UI view to React Native.
3. Android implementations may use Kotlin or Java; iOS implementations may use Swift or Objective-C, depending on architecture and library conventions.
4. Native-to-JavaScript events need a typed contract, lifecycle cleanup, and a defined threading model.
5. JavaScript-to-native calls should validate inputs and surface errors instead of failing silently.
6. Prefer maintained community or platform packages unless custom native behavior is necessary.

### Question: How do Android and iOS application lifecycles affect React Native?

**Answer:**
1. Android activities and iOS application scenes have different native lifecycle callbacks.
2. React Native `AppState` provides a cross-platform foreground/background signal, not every native lifecycle detail.
3. Background execution is limited by OS policy and battery controls.
4. Native modules may need to react to lifecycle changes and unregister resources correctly.
5. Test app suspension, resume, process recreation, permissions, and notification flows on real devices.

### Question: How should background tasks be handled?

**Answer:**
1. Do not assume JavaScript continues running indefinitely after the app moves to the background.
2. Use platform-supported background scheduling or maintained libraries compatible with the target OS and React Native version.
3. Design tasks to be resumable, idempotent, and tolerant of delays or termination.
4. Request background modes only when they are necessary and permitted by platform policy.
5. Test battery restrictions, force-quit behavior, and operating-system scheduling on devices.

### Question: How do you build an Android or iOS native module?

**Answer:**
1. Define a small typed API and document threading, permission, error, and lifecycle behavior.
2. Implement the Android side with the project's supported Kotlin/Java module conventions.
3. Implement the iOS side with the project's supported Swift/Objective-C conventions.
4. Register or generate the integration according to the active architecture.
5. Test both platform implementations and the JavaScript-facing contract.
6. Validate debug and release builds and document installation requirements.

---

## 5. Performance, Builds, and Security

### Question: How do you diagnose and improve React Native performance?

**Answer:**
1. Measure on representative physical devices and release-like builds.
2. Separate JavaScript-thread stalls from UI-thread, layout, image, and native-module bottlenecks.
3. Use profiling tools appropriate to the React Native version and platform.
4. Optimize list rows, reduce unnecessary renders, minimize expensive synchronous work, and size images appropriately.
5. Keep startup work and bundle size under control; inspect actual bundle composition.
6. Verify gains with measurements and guard against regressions.

### Question: What causes dropped frames?

**Answer:**
1. Work that blocks the UI thread, JS thread, or rendering pipeline can miss frame deadlines.
2. Large lists, expensive layout, image decoding, excessive state updates, and synchronous JS work can contribute.
3. Profile to identify the responsible thread and interaction rather than guessing.
4. Optimize the measured bottleneck and test on lower-end supported hardware.

### Question: How are release builds and distribution artifacts produced?

**Answer:**
1. Android applications are commonly distributed as signed APKs for direct installation or AABs for Play distribution.
2. iOS release workflows create signed archives and App Store distribution artifacts such as IPAs through Xcode/CI tooling.
3. Protect signing keys, certificates, provisioning profiles, and CI credentials.
4. Build variants/flavors and iOS schemes can separate environments and configuration.
5. Verify production API endpoints, entitlements, permissions, privacy declarations, and crash-symbol mapping before release.
6. Keep environment configuration explicit for development, staging, and production; client-side values are visible in the shipped app and must not contain private secrets.

### Question: What are Fastlane, R8/ProGuard, and crash reporting used for?

**Answer:**
1. Fastlane can automate repeatable build, signing, test, and release steps.
2. Android R8 performs shrinking/optimization/obfuscation; keep rules may be required by reflection or native dependencies.
3. Crash reporting should capture release identifiers and symbolicate native crashes and JavaScript stack traces as supported.
4. Scrub personal data and secrets from logs, breadcrumbs, and crash reports.
5. Test the production configuration; debug success does not guarantee release success.

### Question: What are OTA updates and CodePush limitations?

**Answer:**
1. OTA systems can deliver compatible JavaScript and assets without a full store release, subject to platform policy and provider behavior.
2. They cannot safely replace arbitrary native binary changes; JS must remain compatible with the installed native binary.
3. Use staged rollout, compatibility checks, monitoring, and rollback.
4. Microsoft App Center shut down on March 31, 2025, including its CodePush service; verify the current support, ownership, and store-policy compliance of any alternative before adopting it.
5. Do not assume an OTA update bypasses app-store review rules.

### Question: What are the mobile security best practices?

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

## 6. Practical Coding and Scenarios

### Question: How do you load API data in a `FlatList` with loading, error, and refresh states?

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

### Question: How should infinite scrolling be implemented?

**Answer:**
1. Track a page or cursor, current items, `hasMore`, and in-flight status.
2. Guard `onEndReached` so it cannot launch duplicate requests.
3. Append or merge returned data by stable item ID.
4. Reset paging when the query/filter changes or the user refreshes.
5. Prefer cursor pagination when the server supports it; offset pages may shift as records change.
6. Handle errors with a retry path and do not advance the cursor until the request outcome is known.

### Question: How do you handle login, validation, and navigation?

**Answer:**
1. Validate form shape on the client for usability, while treating server validation as authoritative.
2. Disable duplicate submissions and show progress and field-level errors.
3. Send credentials over TLS and never log them.
4. Store credentials only with an appropriate secure-storage solution; clear them on logout.
5. Gate authenticated routes in the UI but enforce access on the server.
6. Test expired sessions, denied permissions, offline errors, and back navigation.

### Question: How should Redux Toolkit and RTK Query be used in a React Native app?

**Answer:**
1. Use `configureStore` and `createSlice` for shared client state that merits a centralized store.
2. Use RTK Query for remote data caching, request status, and cache invalidation when it fits the architecture.
3. Add the API reducer and middleware to the store.
4. Define query and mutation endpoints, tags, and invalidation behavior.
5. Keep screen-only state local and exclude secrets from ordinary persisted Redux state.
6. Verify Redux and native integration packages with the application's architecture/version.

### Question: A search screen shows results for an older query. What do you do?

**Answer:**
1. Reproduce the race with deliberately delayed responses.
2. Abort obsolete requests if supported, or associate each request with an increasing ID and ignore stale results.
3. Clean up on unmount and distinguish cancellation from genuine errors.
4. Test that only the latest query controls the visible results.

### Question: A release crashes but debug works. How do you investigate?

**Answer:**
1. Record OS, device, app version, engine, architecture, and release configuration.
2. Inspect symbolicated native crash reports and JavaScript stack traces.
3. Compare release environment values, minification/keep rules, permissions, and native dependencies.
4. Reproduce with the release build locally or in a test distribution.
5. Mitigate safely, add regression coverage, and verify rollout and crash-rate recovery.

### Question: What is a senior-level approach to architecture or migration work?

**Answer:**
1. Clarify constraints, measurable goals, dependencies, and rollout risk.
2. Inventory native modules and confirm architecture compatibility before migration.
3. Pilot on representative functionality and automate builds and tests.
4. Migrate incrementally with telemetry and rollback capability.
5. Communicate trade-offs, ownership, and operational impact to the team.

## 7. Android and iOS Builds and Store Deployment

### Question: How do you create Android and iOS builds for a React Native app?

**Answer:**
1. This guide assumes a React Native Community CLI project with native `android/` and `ios/` directories.
2. Before a release build, set the app's display name, Android `applicationId`, iOS bundle identifier, version, environment configuration, icons, permissions, and signing credentials. Keep signing keys and passwords out of source control.
3. For a Community CLI Android release, build an Android App Bundle (AAB), which is the normal artifact for Google Play:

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

4. Configure an Android upload key and sign the release artifact. With Play App Signing, Google Play manages the app-signing key while the developer protects the upload key. Test the signed build, not only a debug build.
5. On macOS, open the `.xcworkspace`, select the app's scheme and a generic iOS device, configure signing/team and bundle ID, then choose **Product > Archive**. Upload the archive from Xcode Organizer.
6. This project cannot produce a local iOS archive from Windows; use a Mac or macOS CI runner for iOS builds and App Store uploads.
7. An iOS development or simulator build is not an App Store release. A production archive must use distribution signing and satisfy Apple's current submission requirements.
8. Use the [React Native Android release guide](https://reactnative.dev/docs/signed-apk-android) for project-specific signing and build details.

### Question: How do you deploy an Android app to Google Play?

**Answer:**
1. Create a Google Play Console developer account and an app record. Complete the app's store listing, contact details, privacy policy where applicable, content rating, target audience, and Data safety declarations.
2. Set a unique package/application ID and increment `versionCode` for every uploaded Android release. The user-facing version name is separate.
3. Generate and securely retain the upload key. Configure Play App Signing when creating the app, and never commit keystores or credentials to the repository.
4. Build and test a signed AAB. Verify the release on supported Android versions and hardware; validate permissions, purchase flows, deep links, and production service configuration.
5. Upload the AAB to an internal or closed testing track first. Add testers and review pre-launch reports and crashes before considering production.
6. Review Play Console warnings and policy declarations. Submit the release for review; Google may require additional testing or account verification depending on the account and current policies.
7. After testing, promote the signed AAB through Play Console to the intended release track and use a staged rollout when appropriate.
8. Monitor crashes and Android vitals, and halt or roll back the rollout if a serious regression appears. See [Google Play Console setup](https://support.google.com/googleplay/android-developer/answer/9859152).

### Question: How do you deploy an iOS app to the Apple App Store?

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

### Question: What is Firebase, and how do you integrate it into a React Native app?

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

### Question: How do push notifications work, and how do you implement them?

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

### Question: What is deep linking, and how do you support it in React Native?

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

## 10. Bluetooth and BLE

### Question: What is Bluetooth, and what is the difference between Bluetooth Classic and BLE?

**Answer:**
1. Bluetooth is a short-range wireless technology for exchanging data between nearby devices.
2. Bluetooth Classic is commonly used for continuous, higher-throughput connections such as audio. Bluetooth Low Energy (BLE) is optimized for low-power, intermittent data exchange and is widely used by sensors and accessories.
3. BLE devices expose data through **GATT services** and **characteristics**. A central scans and connects; a peripheral advertises and provides services. Characteristics can be read, written, or monitored for notifications/indications.
4. React Native core does **not** include a Bluetooth API. A native third-party library is required to scan for and communicate with Bluetooth devices.
5. For a React Native CLI app that acts as a BLE central (scans for peripherals and connects to them), `react-native-ble-plx` is one option. It supports BLE scanning, connecting, service/characteristic discovery, reads, writes, and notifications/indications.
6. `react-native-ble-plx` is BLE-only: it does not support Bluetooth Classic or making the phone a BLE peripheral. Confirm the accessory's Bluetooth mode and GATT UUIDs before choosing it; use a different maintained native library if the device requires Classic Bluetooth or peripheral advertising.

### Question: How do you implement a BLE connection in a React Native app?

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
