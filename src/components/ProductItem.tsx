import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import Toast from 'react-native-toast-message'
import { addToWishList, removeFromWishList } from '@features/commerce/api/commerceApi'
import { addToCart, removeFromCart, updateCartQty } from '@features/cart/cart_slice/CartSlice'
import { ProductModel } from '@model/ProductModel'
import { AppColors } from '@core/AppColors'
import { useAppDispatch, useAppSelector } from '../AppStore'
import LikeIcon from '@assets/icons/like.svg'
import HeartBlueIcon from '@assets/icons/heart_blue.svg'
import AddIcon from '@assets/icons/add.svg'
import StarIcon from '@assets/icons/star.svg'
import QuantityControl from './QuantityControl'

const formatPrice = (value: number) => value.toLocaleString('en-US')

type Props = { product: ProductModel }

export function ProductItem({ product }: Props) {
  const finalPrice = product.priceAfterDiscount ?? product.price
  const hasDiscount = finalPrice < product.price
  const [liked, setLiked] = useState(false)
  const [loading, setLoading] = useState(false)

  const dispatch = useAppDispatch()
  // How many of this product are in the cart (0 = not in the cart)
  const count = useAppSelector(
    (state) =>
      state.cart.response.data.products.find((e) => e.product._id === product._id)
        ?.count ?? 0,
  )

  const increase = () => {
    if (count === 0) {
      dispatch(addToCart(product))
    } else {
      dispatch(updateCartQty({ productId: product._id, count: count + 1 }))
    }
  }

  const decrease = () => {
    if (count <= 1) {
      // Going below 1 removes it, so the "add" button shows again
      dispatch(removeFromCart({ _id: product._id }))
    } else {
      dispatch(updateCartQty({ productId: product._id, count: count - 1 }))
    }
  }

  const toggleWishList = async () => {
    setLoading(true)
    try {
      if (liked) {
        await removeFromWishList(product._id)
        setLiked(false)
        Toast.show({ type: 'success', text1: 'Removed from wishlist' })
      } else {
        await addToWishList(product._id)
        setLiked(true)
        Toast.show({ type: 'success', text1: 'Added to wishlist' })
      }
    } catch (err: any) {
      Toast.show({
        type: 'error',
        text1: 'Wishlist update failed',
        text2: err?.response?.data?.message ?? err?.message,
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={styles.card}>
      <View>
        <Image source={{ uri: product.imageCover }} style={styles.image} />
        <TouchableOpacity
          style={styles.like}
          activeOpacity={0.7}
          onPress={toggleWishList}
          disabled={loading}
        >
          {liked ? (
            <HeartBlueIcon width={40} height={40} />
          ) : (
            <LikeIcon width={40} height={40} />
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {product.title}
        </Text>
        <Text style={styles.description} numberOfLines={1}>
          {product.description}
        </Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>EGP {formatPrice(finalPrice)}</Text>
          {hasDiscount && (
            <Text style={styles.oldPrice}>{formatPrice(product.price)} EGP</Text>
          )}
        </View>

        <View style={styles.footerRow}>
          <View style={styles.review}>
            <Text style={styles.reviewText}>
              Review ({product.ratingsAverage.toFixed(1)})
            </Text>
            <StarIcon width={15} height={15} />
          </View>

          {count === 0 ? (
            <TouchableOpacity activeOpacity={0.7} onPress={increase}>
              <AddIcon width={30} height={30} />
            </TouchableOpacity>
          ) : (
            <QuantityControl
              count={count}
              onIncrease={increase}
              onDecrease={decrease}
              max={product.quantity}
            />
          )}
        </View>
      </View>
    </View>
  )
}

const CARD_WIDTH = 191

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    marginTop: 16,
    borderWidth: 2,
    borderColor: 'rgba(0, 65, 130, 0.3)',
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: AppColors.white,
  },
  image: { width: '100%', height: 128, resizeMode: 'cover' },
  like: { position: 'absolute', top: 2, right: 2 },
  content: { paddingHorizontal: 8, paddingTop: 8, paddingBottom: 8 },
  title: { fontSize: 14, fontWeight: '400', color: AppColors.darkBlue },
  description: { fontSize: 14, fontWeight: '400', color: AppColors.darkBlue, marginTop: 2 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 8 },
  price: { fontSize: 14, fontWeight: '400', color: AppColors.darkBlue },
  oldPrice: {
    fontSize: 11,
    color: AppColors.blueOpacity,
    textDecorationLine: 'line-through',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
    minHeight: 30,
  },
  review: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  reviewText: { fontSize: 12, fontWeight: '400', color: AppColors.darkBlue },
})

export default ProductItem
