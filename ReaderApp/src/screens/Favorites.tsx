import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import ArticleList from '../components/ArticleList'; // Reusing the ArticleList component

const FavoritesScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      {/* Header */}
      <View className="px-4 pt-12 pb-2">
        <View className="flex-row items-center justify-between h-10 mb-2">
          <Text className="text-[34px] font-bold tracking-tight text-gray-900 dark:text-white leading-none">Favoris</Text>
          <TouchableOpacity className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-200/50 dark:bg-gray-800/50">
            <Icon name="tune" size={20} className="text-primary" />
          </TouchableOpacity>
        </View>
        {/* Search Bar */}
        <View className="py-2">
          <View className="relative flex-row w-full items-center rounded-lg bg-[#e3e5e8] dark:bg-[#1c252e] h-10">
            <View className="pl-3 pr-2">
              <Icon name="search" size={20} className="text-gray-500 dark:text-gray-400" />
            </View>
            <TextInput className="flex-1 bg-transparent text-[17px] text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-500" placeholder="Rechercher" />
            <View className="pr-3 pl-2">
              <Icon name="mic" size={20} className="text-gray-500 dark:text-gray-400" />
            </View>
          </View>
        </View>
      </View>
      {/* Filter Chips */}
      <View className="px-4 pb-4">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row gap-2">
          <TouchableOpacity className="h-8 shrink-0 items-center justify-center rounded-lg bg-primary px-3 shadow-sm">
            <Text className="text-[13px] font-semibold text-white">Tous</Text>
          </TouchableOpacity>
          <TouchableOpacity className="h-8 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-[#1c252e] border border-gray-200 dark:border-gray-700 px-3">
            <Text className="text-[13px] font-medium text-gray-700 dark:text-gray-300">Non lus</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
      {/* Article List - Reusing the component */}
      <ArticleList />
    </SafeAreaView>
  );
};

export default FavoritesScreen;
