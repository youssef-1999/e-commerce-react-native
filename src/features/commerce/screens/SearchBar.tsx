import { Image, StyleSheet, TextInput, View } from 'react-native'
import React from 'react'
import { AppColors } from '../../../core/AppColors'
const searchIcon = require('../../../assets/icons/search.png')
const cartIcon = require('../../../assets/icons/cart.png')
export default function SearchBar() {
  return (
    <View style={styles.searchContainer}>
           <View style={styles.searchBox}>
             <Image source={searchIcon} />
             <TextInput
               style={styles.searchInput}
               placeholder="what do you search for ?"
             />
           </View>
           <Image source={cartIcon} />
         </View>
  )
}

const styles = StyleSheet.create({
     searchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    marginTop: 12,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: AppColors.blue,
    borderRadius: 25,
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
  },
})