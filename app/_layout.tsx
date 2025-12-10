import { View, Text } from "react-native"
import React from "react"
import { Link, Slot } from "expo-router"

const RootLayout = () => {
  return (
    <View className="flex-1 w-full">
      <Slot />
      <View className="bg-blue-500 w-full p-5 mb-20">
        <Link href="/home">Home</Link>
        <Link href={"/test" as any}>Test</Link>
        <Link href="/test/sample">Sample</Link>
        <Link href={"/test/hello" as any}>[ID]-hello</Link>
        <Link href={"/test/1234" as any}>[ID]-1234</Link>
        <Link href="/login">LoginLink</Link>
      </View>
    </View>
  )
}

export default RootLayout
