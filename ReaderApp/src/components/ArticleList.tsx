import React from 'react';
import { FlatList, View, Text } from 'react-native';
import ArticleListItem from './ArticleListItem';

const MOCK_DATA = {
  Today: [
    { id: '1', source: 'The Verge', time: '2m ago', title: 'Apple announces new Vision Pro features in latest update', snippet: 'Apple just dropped a massive update for the Vision Pro, introducing spatial personas and improved hand tracking...', unread: true, starred: false },
    { id: '2', source: 'Daring Fireball', time: '15m ago', title: 'The State of the Mac 2024', snippet: 'It has been an interesting year for the Macintosh platform, with the transition to Apple Silicon nearly complete...', unread: true, starred: false },
    { id: '3', source: 'Hacker News', time: '1h ago', title: 'Show HN: A new algorithm to sort RSS feeds by velocity', snippet: 'I built a new algorithm for sorting RSS feeds based on reading velocity and social signals to surface the most relevant content first.', unread: true, starred: false },
  ],
  Yesterday: [
    { id: '4', source: 'TechCrunch', time: '1d ago', title: 'AI startups are raising money faster than ever before', snippet: 'The funding landscape for artificial intelligence companies has completely shifted gears in Q3...', unread: false, starred: false },
    { id: '5', source: 'Sidebar', time: '1d ago', title: 'Best Web Design Trends for 2024', snippet: 'A curated collection of the most inspiring web design trends we\'ve seen this month.', unread: false, starred: true },
  ]
};

const ArticleList = () => {
  const renderItem = ({ item }) => <ArticleListItem item={item} />;

  const sections = Object.keys(MOCK_DATA).map(key => ({
    title: key,
    data: MOCK_DATA[key]
  }));

  return (
    <FlatList
      data={sections}
      keyExtractor={(item) => item.title}
      renderItem={({ item }) => (
        <View>
          <View className="flex-row items-center justify-between px-4 py-3 sticky top-[105px] z-10 bg-background-light dark:bg-background-dark/95 backdrop-blur-sm">
            <Text className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{item.title}</Text>
          </View>
          <FlatList
            data={item.data}
            renderItem={renderItem}
            keyExtractor={article => article.id}
          />
        </View>
      )}
    />
  );
};

export default ArticleList;
