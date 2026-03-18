import { useRouter } from "expo-router";
import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

const Skill = () => {
  const router = useRouter();

  const skills = [
    { 
      category: "Digital Art", 
      items: ["Illustration", "Concept Art", "Character Design", "Pixel Art", "Animation", "Storyboarding"]
    },
    { 
      category: "Design", 
      items: ["UI/UX Design", "Brand Identity", "Typography", "Layout Design", "Color Theory"]
    },
    { 
      category: "Programming", 
      items: ["HTML5", "CSS3", "JavaScript", "React JS", "Tailwind CSS", "Lua", "C#", "Python", "Git", "C++", "GDScript", "Discord.js", "Adobe Creative Suite", "Blender", "Unity",]
    },
    { 
      category: "Technical", 
      items: ["figma", "Canva", "Clip Studio Paint", "Adobe Photoshop", "Adobe Illustrator", "Adobe XD", "Adobe After Effects", "Blender", "Unity", "GitHub", "Aseprite"]
    }
  ];

  return (
    <ScrollView className="flex-1 bg-white">
      {/* Navigation Header */}
      <View className="px-6 pt-6 pb-4 flex-row justify-between items-center border-b border-gray-100">
        <Pressable onPress={() => router.back()}>
          <Text className="text-2xl font-black text-gray-900">←</Text>
        </Pressable>
        <Text className="text-2xl font-black text-gray-900">Triffy</Text>
      </View>

      {/* Hero Section */}
      <View className="px-6 py-12">
        {/* Heading */}
        <View className="mb-10">
          <Text className="text-4xl font-black text-gray-900 mb-2">My Skills &</Text>
          <Text className="text-4xl font-black text-gray-900 mb-2" 
                style={{marginBottom: 8}}>
            Expertise
          </Text>
        </View>

     
        <Text className="text-gray-600 text-base leading-6 mb-10">
          A comprehensive overview of my skills and expertise across digital art, design, programming, and technical tools. This section highlights my proficiency in various creative and technical disciplines that drive my work.
        </Text>
      </View>

      {/* Skills by Category */}
      <View className="px-6 pb-12">
        {skills.map((skillGroup, idx) => (
          <View key={idx} className="mb-10">
            {/* Category Title */}
            <View className="mb-6">
              <Text className="text-xl font-black text-gray-900 mb-2">{skillGroup.category}</Text>
            </View>

            {/* Skills Grid */}
            <View className="flex-row flex-wrap gap-3">
              {skillGroup.items.map((skill, itemIdx) => (
                <View 
                  key={itemIdx} 
                  className="bg-gradient-to-br from-gray-200 to-gray-100 border border-gray-200 rounded-xl px-5 py-3 shadow-sm"
                >
                  <Text className="text-gray-700 font-semibold text-sm">{skill}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>

      {/* Proficiency Levels Section */}
      <View className="px-6 mb-12">
        <Text className="text-2xl font-black text-gray-900 mb-6">Proficiency Levels</Text>
        
        {[
          { skill: "UI/UX Design", level: 95 },
          { skill: "Graphic Design", level: 95 },
          { skill: "Figma", level: 95 },
          { skill: "Pixel Animation", level: 100 },
        ].map((item, idx) => (
          <View key={idx} className="mb-6">
            <View className="flex-row justify-between mb-2">
              <Text className="text-gray-900 font-semibold">{item.skill}</Text>
              <Text className="text-gray-600 text-sm font-bold">{item.level}%</Text>
            </View>
            <View className="bg-gray-200 rounded-full h-2 overflow-hidden">
              <View 
                className="bg-gradient-to-r from-gray-600 to-gray-900 h-full rounded-full"
                style={{ width: `${item.level}%` }}
              />
            </View>
          </View>
        ))}
      </View>

      {/* Call to Action */}
      <View className="px-6 pb-12">
        <Pressable
          className="bg-gradient-to-r from-black to-gray-900 rounded-xl px-8 py-5 items-center shadow-md mb-4"
          onPress={() => router.push("/projects")}
        >
          <Text className="text-white font-bold text-base">View My Projects</Text>
        </Pressable>

        <Pressable
          className="border-2 border-gray-900 rounded-xl px-8 py-5 items-center"
          onPress={() => router.back()}
        >
          <Text className="text-gray-900 font-bold text-base">Back to Home</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
};

export default Skill;