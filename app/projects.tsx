import { useRouter } from "expo-router";
import React from "react";
import { Linking, Pressable, ScrollView, Text, View} from "react-native";

const Projects = () => {
  const router = useRouter();

  const projects = [
    {
      id: 1,
      title: "Inventory Management System",
      description:
        "A comprehensive web application designed to streamline inventory tracking and management for small to medium-sized businesses. Features include real-time stock updates, order processing, and reporting tools. with multiple warehouses support.",
      tags: ["Web Design", "UI/UX", "React.js", "Inventory System"],
      year: 2024,
      link: "https://github.com/TriffyArt/Inventory-Management-System",
		  github: "https://github.com/TriffyArt/Inventory-Management-System",
    },
    {
      id: 2,
      title: "FoodPanda Clone UI/UX Design",
      description: "A user-friendly and visually appealing UI/UX design for a food delivery application, inspired by FoodPanda. The design focuses on intuitive navigation, vibrant visuals, and seamless user interactions to enhance the overall user experience.",
      tags: ["Web Design", "UI/UX", "React.js", "Inventory System"],
      year: 2024,
      link: "https://www.figma.com/community/file/1572867449289424978/foodpanda-ui-ux-design",
    },
    {
      id: 3,
      title: "Horizontal Card Carousel Slider",
      description: "a sleek and interactive horizontal card carousel slider designed to showcase content in an engaging manner. Perfect for portfolios, product displays, or featured articles, this design emphasizes smooth transitions and user-friendly navigation.",
      tags: ["Web Design", "UI/UX", "Figma"],
      year: 2025,
      link: "https://www.figma.com/community/file/1584093410014962661/horizontal-card-carousel-slider",
    },
    {
      id: 4,
      title: "DWPHxDWGlobal2025 Competition Landing Page Design",
      description: "A modern and visually captivating landing page design for the DWPHxDWGlobal2025 competition. The design highlights key information about the company, encourages user engagement, and provides a seamless experience for visitors interested in participating or learning more about the competition.",
      tags: ["Web Design", "UI/UX", "Figma"],
      year: 2025,
      link: "https://www.figma.com/proto/89RwA1jwEuO7B33kktyrN9/Psalm-Zyhrone-M.-Salcedo_DWPHxDWGlobal2025",
    },
  ];

  const openLink = (url?: string) => {
    if (url) {
      Linking.openURL(url);
    }
  };

  return (
    <ScrollView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="px-6 pt-6 pb-4 flex-row justify-between items-center border-b border-gray-100">
        <Pressable onPress={() => router.back()}>
          <Text className="text-2xl font-black text-gray-900">←</Text>
        </Pressable>
        <Text className="text-2xl font-black text-gray-900">Triffy</Text>
      </View>

      {/* Hero */}
      <View className="px-6 py-12">
        <Text className="text-4xl font-black mb-2">My Projects</Text>
        <Text className="text-gray-600 text-base leading-6">
         A collection of creative projects spanning branding, web design, digital art, and more. Each project represents a unique challenge and creative solution.
        </Text>
      </View>

      {/* Projects */}
      <View className="px-6 pb-12">
        {projects.map((project) => (
          <View
            key={project.id}
            className="bg-gray-50 border border-gray-200 rounded-2xl p-6 mb-6"
          >

            {/* Title */}
            <View className="flex-row justify-between mb-3">
              <Text className="text-lg font-black text-gray-900 flex-1">
                {project.title}
              </Text>

              <View className="px-3 py-1">
                <Text className="text-green-700 text-xs font-bold">
                  {project.year}
                </Text>
              </View>
            </View>

            {/* Description */}
            <Text className="text-gray-700 text-sm mb-4">
              {project.description}
            </Text>

            {/* Tags */}
            <View className="flex-row flex-wrap gap-2 mb-4">
              {project.tags.map((tag, idx) => (
                <View key={idx} className="bg-gray-300 px-3 py-1 rounded-full">
                  <Text className="text-gray-700 text-xs font-semibold">
                    {tag}
                  </Text>
                </View>
              ))}
            </View>

            {/* Buttons */}
            <View className="flex-row gap-3">
              {project.link && (
                <Pressable
                  className="flex-1 bg-gray-800 py-3 rounded-lg items-center"
                  onPress={() => openLink(project.link)}
                >
                  <Text className="text-white font-bold text-sm">
                    Link to Project
                  </Text>
                </Pressable>
              )}

              {project.github && (
                <Pressable
                  className="flex-1 border border-gray-300 py-3 rounded-lg items-center"
                  onPress={() => openLink(project.github)}
                >
                  <Text className="text-gray-900 font-bold text-sm">
                    GitHub
                  </Text>
                </Pressable>
              )}
            </View>
          </View>
        ))}
      </View>

      {/* CTA */}
      <View className="px-6 pb-12 gap-4">
        <Pressable
          className="bg-gray-600 rounded-xl px-8 py-5 items-center"
          onPress={() => router.push("/skill")}
        >
          <Text className="text-white font-bold text-base">
            View My Skills
          </Text>
        </Pressable>

        <Pressable
          className="border-2 border-gray-900 rounded-xl px-8 py-5 items-center"
          onPress={() => router.back()}
        >
          <Text className="text-gray-900 font-bold text-base">
            Back to Home
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
};

export default Projects;