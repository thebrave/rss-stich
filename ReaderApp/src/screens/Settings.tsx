import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, Switch } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const SettingsScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView>
        {/* Header */}
        <View className="items-center px-4 py-3 justify-between h-14 border-b border-gray-200 dark:border-gray-800">
          <Text className="text-black dark:text-white text-lg font-bold">Paramètres</Text>
        </View>

        {/* Profile Section */}
        <View className="px-4 py-6">
          <View className="flex-row gap-4 items-center">
            <View className="w-20 h-20 rounded-full bg-gray-300" />
            <View>
              <Text className="text-black dark:text-white text-xl font-bold">Jean Dupont</Text>
              <Text className="text-gray-500 dark:text-gray-400">jean.dupont@example.com</Text>
            </View>
          </View>
        </View>

        {/* Section: Compte */}
        <View className="mb-6">
          <Text className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase px-6 ml-2 pb-2">Compte</Text>
          <View className="rounded-xl bg-surface-light dark:bg-surface-dark mx-4 shadow-sm border border-gray-100 dark:border-gray-800">
            <TouchableOpacity className="flex-row items-center gap-3 px-4 py-3.5 justify-between">
              <Icon name="credit-card" size={20} className="text-white" />
              <Text className="text-gray-900 dark:text-white flex-1">Gérer l'abonnement</Text>
              <Icon name="chevron-right" size={20} className="text-gray-400 dark:text-gray-500" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Logout Button */}
        <View className="px-4 mt-8">
          <TouchableOpacity className="w-full bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 rounded-xl py-3.5 items-center">
            <Text className="text-red-500 font-semibold">Déconnexion</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;
