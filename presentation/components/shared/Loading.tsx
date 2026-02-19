import React from 'react'
import { ActivityIndicator, View } from 'react-native'

const Loading = () => {
  return (
    <View className='flex-1 justify-center items-center'>
      <ActivityIndicator color="purple" size={40} />
    </View>
  )
}

export default Loading