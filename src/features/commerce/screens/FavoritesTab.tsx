import { Image, ScrollView, StyleSheet,  } from 'react-native'
import React, { Component } from 'react'
import SearchBar from './SearchBar'
import ProductCartWishItem from '@components/ProductCartWishItem'
const routeLogo = require('@assets/images/route_blue_logo.png')

export class FavoritesTab extends Component {
  render() {
    return (
        <ScrollView
           style={styles.scroll}
           contentContainerStyle={styles.container}
           showsVerticalScrollIndicator={false}
         >
           <Image source={routeLogo} />
           <SearchBar />
           <ProductCartWishItem />
           </ScrollView>
    )
  }
}
const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  container: {
    paddingHorizontal: 17,
    paddingBottom: 24,
  },
})

export default FavoritesTab