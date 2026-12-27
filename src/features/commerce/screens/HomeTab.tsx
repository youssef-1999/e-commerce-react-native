import { Image, ScrollView, StyleSheet } from 'react-native'
import React from 'react'
import SearchBar from './SearchBar'
import HomeCarousel from './HomeCarousel'
import CategoriesSection from './CategoriesSection'
import ProductsSection from './ProductsSection'

const routeLogo = require('../../../assets/images/route_blue_logo.png')

export default function HomeTab() {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Image source={routeLogo} />
      <SearchBar />
      <HomeCarousel />
      <CategoriesSection />
      <ProductsSection type="newArrivals" />
      <ProductsSection type="bestSelling" />
    </ScrollView>
  )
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
