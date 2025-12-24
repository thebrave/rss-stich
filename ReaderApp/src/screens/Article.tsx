import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const ArticleScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView>
        {/* Header */}
        <View className="sticky top-0 z-50 flex-row items-center justify-between px-4 py-3 bg-background-light/95 dark:bg-background-dark/95 border-b border-slate-200 dark:border-slate-800">
          <TouchableOpacity className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800">
            <Icon name="arrow-back-ios-new" size={24} className="text-slate-900 dark:text-white" />
          </TouchableOpacity>
          <View className="flex-col items-center">
            <Text className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">The Verge</Text>
          </View>
          <TouchableOpacity className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800">
            <Icon name="text-fields" size={24} className="text-slate-900 dark:text-white" />
          </TouchableOpacity>
        </View>

        {/* Main Content */}
        <View className="p-5">
          <Text className="text-3xl font-bold leading-tight text-slate-900 dark:text-white mb-4">
            The Future of AI in Mobile Design
          </Text>
          {/* Meta Data */}
          <View className="flex-row items-center gap-3 mb-6 pb-6 border-b border-slate-200 dark:border-slate-800">
            <View className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700" />
            <View>
              <Text className="font-medium text-slate-900 dark:text-slate-200">John Doe</Text>
              <Text className="text-xs text-slate-500 dark:text-slate-400">Oct 24 • 5 min read</Text>
            </View>
          </View>
          {/* Hero Image */}
          <View className="w-full aspect-video rounded-xl bg-slate-200 dark:bg-slate-700 mb-8" />
          {/* Body Text */}
          <Text className="text-lg text-slate-800 dark:text-slate-300 leading-relaxed">
            Artificial Intelligence is rapidly reshaping how we interact with our mobile devices...
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View className="fixed bottom-0 left-0 right-0 z-40 px-6 py-4 pb-8 bg-background-light/90 dark:bg-background-dark/90 border-t border-slate-200 dark:border-slate-800">
        <View className="flex-row items-center justify-between max-w-md mx-auto">
          <TouchableOpacity className="p-3"><Icon name="chevron-left" size={28} className="text-slate-500" /></TouchableOpacity>
          <TouchableOpacity className="p-3"><Icon name="star-border" size={26} className="text-slate-500" /></TouchableOpacity>
          <TouchableOpacity className="p-3"><Icon name="check-circle-outline" size={26} className="text-slate-500" /></TouchableOpacity>
          <TouchableOpacity className="p-3"><Icon name="share" size={26} className="text-slate-500" /></TouchableOpacity>
          <TouchableOpacity className="p-3"><Icon name="chevron-right" size={28} className="text-slate-500" /></TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ArticleScreen;
