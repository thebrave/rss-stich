import React from 'react';
import { SafeAreaView } from 'react-native';
import TimelineHeader from '../components/TimelineHeader';
import FilterTabs from '../components/FilterTabs';
import ArticleList from '../components/ArticleList';

const TimelineScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <TimelineHeader />
      <FilterTabs />
      <ArticleList />
    </SafeAreaView>
  );
};

export default TimelineScreen;
