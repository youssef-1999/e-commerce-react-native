import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, {  useState } from 'react'
import Toast from 'react-native-toast-message'
import {  getWishList, removeFromWishList } from '@features/commerce/api/commerceApi'
import { ProductModel } from '@model/ProductModel'
import { AppColors } from '@core/AppColors'
import HeartIcon from '@assets/icons/heart_blue.svg'
import { useFocusEffect } from '@react-navigation/native'


const formatPrice = (value: number) => value.toLocaleString('en-US')

export function ProductCartWishItem() {
  const [products, setProducts] = useState<ProductModel[]>([])



  useFocusEffect(() => {
    getWishList()
      .then((res) => setProducts(res.data))
      .catch((err) => console.log('Failed to load products', err))
  })

  const handleRemove = async (id: string) => {
    try {
      await removeFromWishList(id) // 1. delete on the server
      // 2. delete from the screen: keep every product except this one
      setProducts((prev) => prev.filter((p) => p._id !== id))
      Toast.show({ type: 'success', text1: 'Removed from wishlist' })
    } catch (err: any) {
      Toast.show({
        type: 'error',
        text1: 'Could not remove item',
        text2: err?.response?.data?.message ?? err?.message,
      })
    }
  }

  return (
    <View style={styles.list}>
      {products.map((product) => (
        <WishItem
          key={product._id}
          product={product}
          onRemove={() => handleRemove(product._id)}
        />
      ))}
      {products.length===0 && <View>
        <Text>
          No Products Found Please add a new one
        </Text>
      </View> }
    </View>
  )
}

type WishItemProps = {
  product: ProductModel
  onRemove?: () => void
  onAddToCart?: () => void
}

export function WishItem({ product, onRemove, onAddToCart }: WishItemProps) {
  const finalPrice = product.priceAfterDiscount ?? product.price
  const hasDiscount = finalPrice < product.price
  const color = product.availableColors?.[0]

  return (
    <View style={styles.card}>
      <View style={styles.imageWrap}>
        <Image source={{ uri: product.imageCover }} style={styles.image} />
      </View>

      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.title} numberOfLines={1}>
            {product.title}
          </Text>
          <TouchableOpacity style={styles.heart} activeOpacity={0.7} onPress={onRemove}>
            <HeartIcon width={20} height={20} fill={AppColors.blue} />
          </TouchableOpacity>
        </View>

        {color && (
          <View style={styles.colorRow}>
            <View style={[styles.colorDot, { backgroundColor: color }]} />
            <Text style={styles.colorText}>{color} color</Text>
          </View>
        )}

        <View style={styles.bottomRow}>
          <View style={styles.priceRow}>
            <Text style={styles.price}>EGP {formatPrice(finalPrice)}</Text>
            {hasDiscount && (
              <Text style={styles.oldPrice}>EGP {formatPrice(product.price)}</Text>
            )}
          </View>
          <TouchableOpacity style={styles.cartButton} activeOpacity={0.8} onPress={onAddToCart}>
            <Text style={styles.cartButtonText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

const CARD_HEIGHT = 113
const BORDER = 'rgba(0, 65, 130, 0.3)'

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 17, paddingBottom: 24 },
  list: { gap: 16, marginTop: 24 },

  card: {
    flexDirection: 'row',
    height: CARD_HEIGHT,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 15,
    backgroundColor: AppColors.white,
  },
  imageWrap: {
    width: CARD_HEIGHT,
    height: '100%',
    marginLeft: -1, // overlap the card border so the image sits flush
    marginVertical: -1,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 15,
    overflow: 'hidden',
  },
  image: { width: '100%', height: '100%', resizeMode: 'contain' },

  content: { flex: 1, paddingLeft: 8, paddingRight: 8, paddingVertical: 8, justifyContent: 'space-between' },
  topRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  title: { flex: 1, fontSize: 18, fontWeight: '500', color: AppColors.darkBlue, marginRight: 8 },
  heart: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: AppColors.white,
    justifyContent: 'center',
    alignItems: 'center',
    // shadow (iOS) + elevation (Android)
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },

  colorRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  colorDot: { width: 14, height: 14, borderRadius: 7 },
  colorText: { fontSize: 14, color: AppColors.darkBlue, textTransform: 'capitalize' },

  bottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 1 },
  price: { fontSize: 18, fontWeight: '500', color: AppColors.darkBlue },
  oldPrice: { fontSize: 11, color: AppColors.blueOpacity, textDecorationLine: 'line-through' },

  cartButton: {
    backgroundColor: AppColors.blue,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  cartButtonText: { color: AppColors.white, fontSize: 14, fontWeight: '500' },
})

export default ProductCartWishItem
