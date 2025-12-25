<script setup>
import { articleCategoryListService } from '@/api/article'
import { ref } from 'vue'

defineProps({
  modelValue: {
    type: [Number, String]
  },
  width: {
    type: String
  }
})

const emit = defineEmits(['update:modelValue'])
const channelList = ref([])
const getChannelList = async () => {
  const res = await articleCategoryListService()
  channelList.value = res.data
}
getChannelList()
</script>

<template>
  <el-select
    :style="{ width }"
    :modelValue="modelValue"
    @update:modelValue="emit('update:modelValue', $event)"
  >
  <!-- label展示给用户看，value提交到后台 -->
    <el-option
      v-for="channel in channelList"
      :key="channel.id"
      :label="channel.categoryName"
      :value="channel.id"
    ></el-option>
  </el-select>
</template>