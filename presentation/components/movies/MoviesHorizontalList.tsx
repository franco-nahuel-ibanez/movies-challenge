import { Movie } from '@/infrastructure/interfaces/movie.interface';
import { FlatList, NativeScrollEvent, NativeSyntheticEvent, Text, View } from 'react-native';
import MoviePoster from './MoviePoster';

interface Props {
  title?: string;
  movies: Movie[];
  className?: string;

  loadNextPage?: () => void;
  isLoadingNextPage?: boolean;
}

const MoviesHorizontalList = ({ title, movies, className, loadNextPage, isLoadingNextPage }: Props) => {
  const onScroll = async (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (isLoadingNextPage || isLoadingNextPage === undefined) return;

    const { contentOffset, layoutMeasurement, contentSize } = event.nativeEvent

    const isEndReached = contentOffset.x + layoutMeasurement.width + 600 >= contentSize.width;

    if (!isEndReached) return;
    loadNextPage && loadNextPage()
  }


  return (
    <View className={className}>
      {
        title && <Text className='text-3xl font-bold px-4 mb-2'>{title}</Text>
      }

      <FlatList
        horizontal
        data={movies}
        keyExtractor={(item, i) => `${item.id} - ${i}`}
        renderItem={({ item }) => <MoviePoster id={item.id} poster={item.poster} smallPoster />}
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
      />
    </View>
  )
}

export default MoviesHorizontalList