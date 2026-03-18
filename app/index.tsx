import { useRouter } from "expo-router";
import { Linking, Image, Pressable, ScrollView, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();

  return (
    <ScrollView className="flex-1 bg-white">
      {/* Navigation Header */}
      <View className="px-6 pt-6 pb-4 flex-row justify-between items-center border-b border-gray-100">
        <Text className="text-2xl font-black text-gray-900">Triffy</Text>
        <View className="flex-row gap-6">
          <Text className="text-xs font-semibold text-gray-600 tracking-wider" onPress={() => router.push("/projects")}>
            WORK
          </Text>
          <Text className="text-xs font-semibold text-gray-600 tracking-wider" onPress={() => router.push("/skill")}>
            SKILLS
          </Text>
        </View>
      </View>

      {/* Hero Section */}
      <View className="px-6 py-16 items-center">
        {/* Profile Image */}
        <Image
          source={require("../assets/images/theknight.gif")} 
          style={{ width: 240, height: 240, borderRadius: 16 }}
        />
        
        {/* Main Headline */}
        <View className="mb-6">
          <Text className="text-5xl font-black text-gray-900 text-center leading-tight mb-2">
            Creative Artist
          </Text>
          <Text className="text-5xl font-black text-gray-900 text-center leading-tight mb-2">
            & Designer
          </Text>
        </View>

        {/* Tagline */}
        <Text className="text-gray-600 text-center text-sm leading-6 mb-2 font-medium">
          Crafting beautiful digital experiences through art, design, and creative storytelling
        </Text>
      </View>

      {/* CTA Buttons */}
      <View className="px-6 mb-12 gap-3">
        <Pressable
          className="bg-gray-500 rounded-xl px-6 py-3 items-center shadow-md"
          onPress={() => router.push("/projects")}
        >
          <Text className="text-white font-bold text-sm">View my projects</Text>
        </Pressable>

        <Pressable
          className="border-2 border-gray-900 rounded-xl px-6 py-3 items-center"
          onPress={() => router.push("/skill")}
        >
          <Text className="text-gray-900 font-bold text-sm">Explore Skills</Text>
        </Pressable>
      </View>

      {/* Services Section */}
      <View className="px-6 mb-16">
        <Text className="text-2xl font-black text-gray-900 mb-8">Services</Text>
        
        <View className="gap-4">
          <View className="bg-gray-50 rounded-xl p-6 border border-gray-100">
            <Text className="text-lg font-bold text-gray-900 mb-2">Digital Art</Text>
            <Text className="text-gray-600 text-sm">Original artwork and illustrations created with passion and attention to detail</Text>
          </View>
          
          <View className="bg-gray-50 rounded-xl p-6 border border-gray-100">
            <Text className="text-lg font-bold text-gray-900 mb-2">UI/UX Design</Text>
            <Text className="text-gray-600 text-sm">Intuitive and engaging user interfaces for web and mobile applications</Text>
          </View>
          
          <View className="bg-gray-50 rounded-xl p-6 border border-gray-100">
            <Text className="text-lg font-bold text-gray-900 mb-2">Graphic Design</Text>
            <Text className="text-gray-600 text-sm">Creative visual content and branding solutions for businesses and individuals</Text>
          </View>
          
          <View className="bg-gray-50 rounded-xl p-6 border border-gray-100">
            <Text className="text-lg font-bold text-gray-900 mb-2">Pixel Animation</Text>
            <Text className="text-gray-600 text-sm">Hand-crafted pixel art animations for games and digital media production</Text>
          </View>
        </View>
      </View>

      {/* Skills Section */}
      <View className="px-6 mb-16">
        <Text className="text-2xl font-black text-gray-900 mb-6">Tools & Expertise</Text>
        
        <View className="flex-row flex-wrap gap-2">
          {["Figma", "Adobe XD", "Photoshop", "Illustrator", "UI Design", "UX Research", "Branding", "Design Systems", "Prototyping", "Animation"].map((skill, idx) => (
            <View key={idx} className="bg-gray-50 border border-gray-200 rounded-full px-4 py-2">
              <Text className="text-gray-700 text-xs font-bold">{skill}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* About Section */}
      <View className="px-6 mb-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8">
        <Text className="text-2xl font-black text-gray-900 mb-4">About Me</Text>
        <Text className="text-gray-700 text-base leading-7 mb-4">
          Hello, I'm Psalm
          a passionate digital artist, Web UI/UX Designer with over 3 years of experience in digital art and web UI/UX design.
        </Text>
        <Text className="text-gray-600 text-sm">
          Based in Legazpi, Albay, I specialize in digital art and web UI/UX design. My work combines traditional artistic principles within a modern digital techniques to craft unique and captivating visual narratives.
        </Text>
      </View>

  
      {/* Social & Footer */}
      <View className="px-6 pb-12 items-center border-t border-gray-100 pt-8">
        <Text className="text-gray-600 text-xs font-semibold tracking-wider mb-6">
          CONNECT WITH ME
        </Text>
        <View className="flex-row gap-8 mb-12">
          <Pressable onPress={() => Linking.openURL("https://instagram.com/triffy_22")}>
            <Text className="text-gray-700 font-semibold text-sm">Instagram</Text>
          </Pressable>
          <Pressable onPress={() => Linking.openURL("https://triffyarts.vercel.app")}>
            <Text className="text-gray-700 font-semibold text-sm">Portfolio</Text>
          </Pressable>
        </View>

        {/* Optional small footer text */}
        <Text className="text-gray-500 text-xs">
          © 2026 Triffy. All rights reserved.
        </Text>
      </View>
    </ScrollView>
  );
}