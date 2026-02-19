import { CompleteMovie } from '@/infrastructure/interfaces/movie.interface'
import { Formatter } from '@/utils/formatter'
import React from 'react'
import { Text, View } from 'react-native'

interface Props {
  movie: CompleteMovie
}

const MovieDescription = ({ movie }: Props) => {
  return (
    <View className='mx-5'>
      <View className='flex flex-row'>
        <Text>{movie.rating}</Text>
        <Text> - {movie.genres.join(", ")}</Text>
      </View>

      <Text className='font-bold mt-5 text-2xl'>Sinopsis:</Text>
      <Text className='font-normal mt-2'>{movie.description}</Text>

      <Text className='font-bold mt-5 text-2xl'>Presupuesto:</Text>
      <Text className='font-bold mt-2'>{Formatter.currency(movie.budget)}</Text>


    </View>
  )
}

export default MovieDescription