import MainSlideshow from '@/presentation/components/movies/MainSlideshow';
import MoviesHorizontalList from '@/presentation/components/movies/MoviesHorizontalList';
import Loading from '@/presentation/components/shared/Loading';
import { useMovies } from '@/presentation/hooks/useMovies';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


const HomeScreen = () => {
  const safeArea = useSafeAreaInsets();
  const { nowPlayingQuery, popularQuery, topRatedQuery, upcomingQuery } = useMovies()

  if (nowPlayingQuery.isLoading || popularQuery.isLoading) {
    return <Loading />
  }

  return (
    <ScrollView>
      <View className='mt-2 pb-10' style={{ paddingTop: safeArea.top }}>
        <Text className='text-3xl font-bold px-4 mb-2'>Home Screen</Text>

        <MainSlideshow movies={nowPlayingQuery.data ?? []} />

        {/*Popular */}
        <MoviesHorizontalList className='mb-5' title='Popular' movies={popularQuery.data ?? []} />

        {/*Top Rated */}
        <MoviesHorizontalList
          className='mb-5'
          title='Top Rated'
          movies={topRatedQuery.data?.pages.flat() ?? []}
          loadNextPage={topRatedQuery.fetchNextPage}
          isLoadingNextPage={topRatedQuery.isFetchingNextPage}
        />

        {/*Upcoming */}
        <MoviesHorizontalList className='mb-5' title='Upcoming' movies={upcomingQuery.data ?? []} />
      </View>
    </ScrollView>
  )

}

export default HomeScreen