import MovieCast from '@/presentation/components/movie/MovieCast'
import MovieDescription from '@/presentation/components/movie/MovieDescription'
import MovieHeader from '@/presentation/components/movie/MovieHeader'
import Loading from '@/presentation/components/shared/Loading'
import { useMovie } from '@/presentation/hooks/useMovie'
import { useLocalSearchParams } from 'expo-router'
import React from 'react'
import { ScrollView } from 'react-native'

const MovieScreen = () => {
  const { id } = useLocalSearchParams()

  const { movieQuery, actorsQuery } = useMovie(+id);

  if (movieQuery.isLoading || !movieQuery.data || !actorsQuery.data) {
    return <Loading />
  }

  return (
    <ScrollView>
      <MovieHeader
        title={movieQuery.data.title}
        originalTitle={movieQuery.data.originalTitle}
        poster={movieQuery.data.poster}
      />

      <MovieDescription movie={movieQuery.data} />

      {/* CAST */}
      <MovieCast cast={actorsQuery.data} />

    </ScrollView>
  )
}

export default MovieScreen 