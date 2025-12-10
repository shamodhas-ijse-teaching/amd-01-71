import { View, Text } from "react-native"
import React from "react"
import { useLocalSearchParams } from "expo-router"

const ID = () => {
  const params = useLocalSearchParams()

  //   params.id // [id]
  //   params.hello // [hello]

  return (
    <View className="flex-1 justify-center items-center">
      <Text>[ID]</Text>
      <Text>Param data : {params?.id}</Text>
    </View>
  )
}

export default ID
