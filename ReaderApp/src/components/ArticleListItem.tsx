import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

const ArticleListItem = ({ item }) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('Article')}
      className="group relative flex-row gap-4 px-4 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors border-b border-slate-100 dark:border-slate-800/50"
    >
      <View className="flex-1 min-w-0">
        <View className="flex-row items-center gap-2 mb-1.5">
          <View className="w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden shrink-0" />
          <Text className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{item.source}</Text>
          <Text className="text-[11px] text-slate-400 dark:text-slate-600">•</Text>
          <Text className="text-[11px] text-slate-400 dark:text-slate-600">{item.time}</Text>
          {item.unread && <View className="w-2 h-2 rounded-full bg-primary ml-auto mr-1" />}
        </View>
        <Text className="text-[15px] font-semibold leading-tight text-slate-900 dark:text-white mb-1.5">{item.title}</Text>
        <Text className="text-[13px] leading-relaxed text-slate-500 dark:text-slate-400 line-clamp-2">{item.snippet}</Text>
      </View>
      <View className="flex-col justify-between items-end gap-2 shrink-0">
        <View className="h-[72px] w-[24px] flex items-center justify-end">
          <TouchableOpacity className="text-slate-300 dark:text-slate-600 hover:text-yellow-400 dark:hover:text-yellow-400 transition-colors mt-auto">
            <Icon name={item.starred ? 'star' : 'star-border'} size={20} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ArticleListItem;
