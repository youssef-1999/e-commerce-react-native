import { StyleSheet } from "react-native";
import { AppColors } from "./AppColors";

// lineHeight must be larger than fontSize (~1.4x), otherwise glyphs get clipped.
export const AppTextStyles=StyleSheet.create({
     DarkBlueMedium18s500w:{fontSize:18,lineHeight:26,fontWeight:500,color:AppColors.darkBlue},
     DarkBlueRegular12s400w:{fontSize:12,lineHeight:17,fontWeight:500,color:AppColors.blue},
     DarkBlueRegular14s400w:{fontSize:14,lineHeight:20,fontWeight:500,color:AppColors.darkBlue},
     blueOpacityRegular11s400w:{fontSize:11,lineHeight:16,fontWeight:500,color:AppColors.blueOpacity},
     semiBold24s600w:{fontSize:24,lineHeight:34,fontWeight:600,color:AppColors.white},
     light16s300w:{fontSize:16,lineHeight:22,fontWeight:300,color:AppColors.white},
     medium18s500w:{fontSize:18,lineHeight:26,fontWeight:500,color:AppColors.white},
     regular18s400w:{fontSize:18,lineHeight:26,fontWeight:400,color:AppColors.white},
     semiBold20s600w:{fontSize:20,lineHeight:28,fontWeight:600,color:AppColors.darkBlue},

     red12s400w:{fontSize:12,lineHeight:17,fontWeight:400,color:AppColors.red}
})
