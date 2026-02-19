import { Cast } from '@/infrastructure/interfaces/cast.interface'
import React from 'react'
import { Image, Text, View } from 'react-native'

interface Props {
  cast: Cast
}

const ActorCard = ({ cast }: Props) => {
  return (
    <View className='w-[60px] mx-8'>
      <Image
        source={{ uri: cast.avatar }}
        className="w-[100px] h-[150] rounded-2xl shadow"
        resizeMode="cover"
      />
      <View>
        <Text
          numberOfLines={2}
          adjustsFontSizeToFit
          className="font-bold text-lg"
        >
          {cast.name}
        </Text>
        <Text className="text-gray-600 text-xs">{cast.character}</Text>
      </View>
    </View>
  )
}

export default ActorCard