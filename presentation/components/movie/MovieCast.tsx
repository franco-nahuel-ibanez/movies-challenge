import { Cast } from '@/infrastructure/interfaces/cast.interface'
import React from 'react'
import { FlatList, Text, View } from 'react-native'
import ActorCard from './ActorCard'

interface Props {
  cast: Cast[]
}

const MovieCast = ({ cast }: Props) => {
  return (
    <View>
      <Text className='mx-5 mt-5 mb-2 font-bold text-2xl'>Actores:</Text>

      <FlatList
        horizontal
        data={cast}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ActorCard cast={item} />}
        showsHorizontalScrollIndicator={false}
      />

    </View>
  )
}

export default MovieCast