import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const TimelineHeader = () => {
  return (
    <View className="flex-row items-center justify-between px-4 pt-4 pb-2 h-[60px] bg-background-light/90 dark:bg-background-dark/90 border-b border-slate-200 dark:border-slate-800">
      <TouchableOpacity className="p-2 -ml-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800">
        <Icon name="menu" size={28} className="text-slate-900 dark:text-white" />
      </TouchableOpacity>
      <Text className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">Timeline</Text>
      <View className="flex-row items-center gap-1">
        <TouchableOpacity className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800">
          <Icon name="search" size={24} className="text-slate-900 dark:text-white" />
        </TouchableOpacity>
        <TouchableOpacity className="p-2 -mr-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800">
          <Icon name="done-all" size={24} className="text-slate-900 dark:text-white" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TimelineHeader;
