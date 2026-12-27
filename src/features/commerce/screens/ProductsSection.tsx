import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { getProducts } from '../api/commerceApi'
import { ProductModel } from '../../../model/ProductModel'
import { AppTextStyles } from '../../../core/AppTextStyles'
import ProductItem from '@components/ProductItem'

export type ProductsSectionType = 'bestSelling' | 'newArrivals'

const SECTION_TITLES: Record<ProductsSectionType, string> = {
  bestSelling: 'Best Selling',
  newArrivals: 'New Arrivals',
}

const sortProducts = (products: ProductModel[], type: ProductsSectionType) => {
  if (type === 'bestSelling') {
    // Most units sold first
    return [...products].sort((a, b) => b.sold - a.sold)
  }
  // Newest first. Reversing first means that when dates are equal
  // (as in the mock data), the products added last come first.
  return [...products]
    .reverse()
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
}

type Props = { type: ProductsSectionType }

export function ProductsSection({ type }: Props) {
  const [products, setProducts] = useState<ProductModel[]>([])

  useEffect(() => {
    getProducts()
      .then((res) => setProducts(res.data))
      .catch((err) => console.log('Failed to load products', err))
  }, [])

  return (
    <View>
      <Text style={[AppTextStyles.DarkBlueMedium18s500w, styles.header]}>
        {SECTION_TITLES[type]}
      </Text>
      {products.length === 0 ? (
        <ActivityIndicator style={styles.loader} />
      ) : (
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item._id}
          data={sortProducts(products, type)}
          renderItem={({ item }) => <ProductItem product={item} />}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  header: { marginTop: 24 },
  list: { gap: 16 },
  loader: { marginTop: 16 },
})

export default ProductsSection
