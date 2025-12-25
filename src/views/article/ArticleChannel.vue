<script setup>
import { Edit, Delete } from '@element-plus/icons-vue'
import { ref } from 'vue'

// 加载
const loading = ref(false)

const categoryList = ref([])
// 获取文章分类
import { articleCategoryListService } from '@/api/article.js'
const articleCategoryList = async () => {
  loading.value = true
  let result = await articleCategoryListService()
  categoryList.value = result.data
  loading.value = false  
}
articleCategoryList()

// 弹层
import ChannelEdit from './components/ChannelEdit.vue'
const dialog = ref(null)
// 添加分类按钮
const onAddChannel = () => {
  dialog.value.open({})
}

// 编辑按钮
const onEditChannel = (row) => {
  // console.log(row)
  // console.log(row.id)
  dialog.value.open(row) //回显数据
}

// 删除按钮
import { articleCategoryDeleteService } from '@/api/article'
const onDelChannel = async (row) => {
  await ElMessageBox.confirm('你确认删除该分类信息吗？', '温馨提示', {
    type: 'warning',
    confirmButtonText: '确认',
    cancelButtonText: '取消'
  })
  await articleCategoryDeleteService(row.id)
  ElMessage({ type: 'success', message: '删除成功' })
  articleCategoryList()
}

// 确认按钮
const onSuccess = () => {
  articleCategoryList()
}
</script>

<template>
  <!-- page-container是自己封装的组件 -->
  <page-container title="文章分类">
    <template #extra>
      <el-button type="primary" @click="onAddChannel"> 添加分类 </el-button>
    </template>

    <el-table v-loading="loading" :data="categoryList" style="width: 100%;">
      <el-table-column label="序号" width="100" type="index"> </el-table-column>
      <el-table-column label="分类名称" prop="categoryName"></el-table-column>
      <el-table-column label="分类别名" prop="categoryAlias"></el-table-column>
      <el-table-column label="操作" width="150">
        <!-- row 就是 channelList 的一项， $index 下标 -->
        <template #default="{ row }">
          <el-button :icon="Edit" circle plain type="primary" @click="onEditChannel(row)"></el-button>
          <el-button :icon="Delete" circle plain type="danger" @click="onDelChannel(row)"></el-button>
        </template>
      </el-table-column>

      <template #empty>
        <el-empty description="没有数据"></el-empty>
      </template>
    </el-table>

    <!-- 弹窗(子组件通知父组件回显) -->
    <channel-edit ref="dialog" @success="onSuccess"></channel-edit>
  </page-container>
</template>

<style lang="scss" scoped>
.page-container {
    min-height: 100%;
    box-sizing: border-box;

    .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
}
</style>