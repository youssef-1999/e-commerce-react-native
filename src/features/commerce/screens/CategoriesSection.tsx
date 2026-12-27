import { ActivityIndicator, FlatList, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { AppColors } from '../../../core/AppColors'
import { AppTextStyles } from '../../../core/AppTextStyles'
import { Category } from '../../../model/CategoryModel';
import { getCategories } from '../api/commerceApi';

const ROWS = 2;

export default function CategoriesSection({ onViewAll }: { onViewAll?: () => void }) {
  const [data, setData] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  // Split the items across 2 rows that scroll sideways together
  const columns = Math.max(1, Math.ceil(data.length / ROWS));

  useEffect(() => {
    getCategories()
      .then((res) => setData(res.data))
      .catch((err) => console.log('Failed to load categories', err))
      .finally(() => setLoading(false));
  }, []);
  return (
    <View>
      <View style={styles.container}>
        <Text style={AppTextStyles.DarkBlueMedium18s500w}>Categories</Text>
        <Pressable onPress={onViewAll} hitSlop={8}>
          <Text style={AppTextStyles.DarkBlueRegular12s400w}>View All</Text>
        </Pressable>
      </View>
      {loading ? (
        <ActivityIndicator style={styles.loader} />
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <FlatList
            key={`cols-${columns}`}
            scrollEnabled={false}
            numColumns={columns}
            columnWrapperStyle={columns > 1 ? styles.row : undefined}
            keyExtractor={(item) => item._id}
            data={data}
            renderItem={({ item }) => <CategoryItem category={item} />}
          />
        </ScrollView>
      )}
    </View>
  );
}
function CategoryItem({ category }: { category: Category }) {
return (
  <View style={styles.categoryItemStyles}>
    <Image source={{ uri: category.image }} style={styles.image} />
    <Text style={[AppTextStyles.DarkBlueRegular14s400w, styles.categoryName]}>{category.name}</Text>
  </View>
)
}

const styles = StyleSheet.create({
  image:{
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  categoryName: {
    marginTop: 8,
    textAlign: 'center',
  },
  row: {
    gap: 16,
  },
  loader: {
    marginTop: 16,
  },
  categoryItemStyles:{
    width: 100,
    alignItems: 'center',
    marginTop: 16,
  },
  viewAll: {
    color: AppColors.darkBlue,
  },
  // Figma: "header 1" · 18/18, fill #06004F, left-aligned, top
  title: {
    fontSize: 18,
    lineHeight: 18,
    fontWeight: '700',
    color: AppColors.darkBlue,
    textAlign: 'left',
    textAlignVertical: 'top',
  },
})
