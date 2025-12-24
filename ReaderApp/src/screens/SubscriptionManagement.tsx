import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const SubscriptionManagementScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      {/* Header */}
      <View className="flex-row items-center p-4 pb-2 justify-between border-b dark:border-[#283039] border-gray-200">
        <TouchableOpacity className="size-10 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10">
          <Icon name="arrow-back" size={24} className="text-gray-900 dark:text-white" />
        </TouchableOpacity>
        <Text className="text-gray-900 dark:text-white text-lg font-bold">Abonnements</Text>
        <TouchableOpacity className="size-10 items-center justify-center rounded-full bg-primary text-white">
          <Icon name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView>
        {/* Search */}
        <View className="px-4 py-4">
          <TextInput className="w-full h-11 rounded-lg bg-white dark:bg-[#283039] px-4 text-gray-900 dark:text-white" placeholder="Rechercher ou ajouter une URL..." />
        </View>

        {/* Subscription List */}
        <View className="px-4 py-2">
          <Text className="text-xs font-semibold uppercase text-[#9dabb9]">Tech News</Text>
        </View>
        <View>
          <TouchableOpacity className="flex-row items-center gap-4 px-4 py-3 border-b dark:border-[#1E262F] border-gray-100">
            <View className="size-12 rounded-lg bg-gray-200 dark:bg-[#283039]" />
            <View className="flex-1">
              <Text className="text-gray-900 dark:text-white font-medium">The Verge</Text>
              <Text className="text-[#9dabb9] text-xs">theverge.com/rss</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SubscriptionManagementScreen;
