import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

const FilterTabs = () => {
  const [activeFilter, setActiveFilter] = useState('Unread');

  const filters = ['Unread', 'All', 'Starred'];

  return (
    <View className="px-4 pb-3 pt-1 bg-background-light dark:bg-background-dark">
      <View className="flex-row h-9 w-full items-center rounded-lg bg-slate-200 dark:bg-[#1f2933] p-1 shadow-inner">
        {filters.map(filter => (
          <TouchableOpacity
            key={filter}
            onPress={() => setActiveFilter(filter)}
            className={`relative flex-1 items-center justify-center rounded-[6px] py-1`}
          >
            <View className={`absolute inset-0 rounded-[6px] bg-white dark:bg-slate-700 shadow-sm transition-all duration-200 ${activeFilter === filter ? 'opacity-100' : 'opacity-0'}`} />
            <Text className={`relative z-10 text-xs font-semibold transition-colors ${activeFilter === filter ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default FilterTabs;
