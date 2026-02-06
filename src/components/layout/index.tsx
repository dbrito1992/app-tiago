import React from "react";
import { View, RefreshControl, ScrollView, StyleSheet } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Sidebar } from "../sidebar";
import { OfflineScreen } from "../offline-screen";

import { Header } from "./header";
import { SidebarProvider, RefreshProvider, useRefresh, useNetwork } from "../../.../../../src/context";
import { useZeti } from "../../.../../../src/lib";

export type LayoutProps = {
  back?: boolean | string;
  children: React.ReactNode;
  header?: { disable?: boolean };
  minimal?: boolean;
  title?: string;
  headerRight?: React.ReactNode;
  refreshable?: boolean;
  refreshExcludeKeys?: string[];
  showOfflineScreen?: boolean;
};

function LayoutContent({
  children,
  header,
  back,
  minimal = false,
  title,
  headerRight,
  refreshable = false,
  showOfflineScreen = true,
}: Omit<LayoutProps, "refreshExcludeKeys">) {
  const insets = useSafeAreaInsets();
  const { isRefreshing, onRefresh } = useRefresh();
  const { isOnline } = useNetwork();
  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor || "";

  if (!isOnline && showOfflineScreen) {
    return <OfflineScreen />;
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {!header?.disable && (
        <Header 
          back={back} 
          minimal={minimal} 
          title={title}
          headerRight={headerRight}
        />
      )}

      {refreshable ? (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              tintColor={primaryColor}
              colors={[primaryColor]}
              progressBackgroundColor="#1c1c1e"
            />
          }
        >
          {children}
        </ScrollView>
      ) : (
        <View style={styles.content}>{children}</View>
      )}

      {!minimal && <Sidebar />}
    </View>
  );
}

export function Layout({
  refreshExcludeKeys,
  showOfflineScreen = true,
  ...props
}: LayoutProps) {
  return (
    <SidebarProvider>
      <RefreshProvider excludeKeys={refreshExcludeKeys}>
        <LayoutContent {...props} showOfflineScreen={showOfflineScreen} />
      </RefreshProvider>
    </SidebarProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
  },
});
