import React, { useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';

import { client } from '../../../src/client';
import { stringfyJSON, useAuth, useAuthQuery } from '../../../src/lib';

import { HomeBanner } from './banner';
import { HomeSkeleton } from './skeleton';
import { Layout } from '../../../src/components';
import { CourseCategory } from './course-category';

export function HomeScreen() {
  const { data, isFetching } = useAuthQuery({
    queryKey: ['course_paginated_category'],
    queryFn: () => {
      return client({
        url: '/education/course/paginated-category',
        method: 'get',
      });
    },
  });
  const showSkeleton = isFetching;

  const { refreshToken } = useAuth();

  useEffect(() => {
    refreshToken();
  }, []);

  return (
    <Layout refreshable>
      {showSkeleton ? (
        <HomeSkeleton />
      ) : (
        <View style={styles.container}>
          {data && <HomeBanner data={data} />}

          {data?.items?.map((item) => (
            <CourseCategory key={item.categoryId} {...item} />
          ))}
        </View>
      )}
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#171717',
    paddingBottom: 40,
    minHeight: '100%',
  },
});
