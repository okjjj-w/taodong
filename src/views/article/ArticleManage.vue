<script setup>
import ChannelSelect from './components/ChannelSelect.vue'
import { Delete, Edit } from '@element-plus/icons-vue'
import { ref } from 'vue'
//文章分类数据模型
const articleList = ref([])

const params = ref({
  pageNum: 1,
  pageSize: 3,
  categoryId: '', //用户搜索时选中的分类id
  state: '',  //用户搜索时选中的发布状态
})
const total = ref('')  //总页数
const loading = ref(false) // 加载

// 获取文章分类
const categoryList = ref([])
import { articleCategoryListService, articleListService } from '@/api/article.js'
const articleCategoryList = async () => {
  let result = await articleCategoryListService()
  categoryList.value = result.data
}
articleCategoryList()

// 获取文章列表数据(只有categoryId，没有categoryName)
const getArticleList = async () => {
  loading.value = true
  const res = await articleListService(params.value)
  articleList.value = res.data.records
  total.value = res.data.total

  // 添加categoryName属性
  for (let i = 0; i < articleList.value.length; i++){
    let article = articleList.value[i]
    for (let j = 0; j < categoryList.value.length; j++){
      if (article.categoryId == categoryList.value[j].id) {
        article.categoryName = categoryList.value[j].categoryName
      }
    }
  }
  loading.value = false
}
getArticleList()

// 分页
const onSizeChange = (size) => {
  params.value.pageNum = 1
  params.value.pageSize = size
  getArticleList()
}
const onCurrentChange = (page) => {
  params.value.pageNum = page
  getArticleList()
}

// 搜索
const onSearch = () => {
  params.value.pageNum = 1
  getArticleList()
}
// 重置
const onReset = () => {
  params.value.pageNum = 1
  params.value.categoryId = ''
  params.value.state = ''
  getArticleList()
}

// 抽屉
import ArticleEdit from './components/ArticleEdit.vue'
const articleEditRef = ref()
// 新增
const onAddArticle = () => {
  articleEditRef.value.open({})
}
const onEditArticle = (row) => {
  articleEditRef.value.open(row)
}
import { artDeleteService } from '@/api/article'
const onDeleteArticle = async (row) => {
  await ElMessageBox.confirm('你确认删除该文章信息吗？', '温馨提示', {
    type: 'warning',
    confirmButtonText: '确认',
    cancelButtonText: '取消'
  })
  await artDeleteService(row.id)
  ElMessage({ type: 'success', message: '删除成功' })
  getArticleList()
}

// 添加修改成功
const onSuccess = (type) => {
  if (type === 'add') {
    // 如果是添加，需要跳转渲染最后一页，编辑直接渲染当前页
    const lastPage = Math.ceil((total.value + 1) / params.value.pageSize)
    params.value.pageNum = lastPage
  }
  getArticleList()
}
</script>

<template>
  <page-container title="文章管理">
    <template #extra>
      <el-button type="primary" @click="onAddArticle">发布文章</el-button>
    </template>

    <el-form inline>
      <el-form-item label="文章分类：" clearable placeholder="Select" style="width: 240px">
        <channel-select v-model="params.categoryId"></channel-select>
      </el-form-item>
      <el-form-item label="发布状态：" clearable placeholder="Select" style="width: 240px">
        <el-select v-model="params.state">
          <el-option label="已发布" value="已发布"></el-option>
          <el-option label="草稿" value="草稿"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button @click="onSearch" type="primary">搜索</el-button>
        <el-button @click="onReset">重置</el-button>
      </el-form-item>
    </el-form>

    <el-table v-loading="loading" :data="articleList" style="width: 100%">
      <el-table-column label="文章标题" width="400">
        <template #default="{ row }">
          <el-link type="primary" :underline="false">{{ row.title }}</el-link>
        </template>
      </el-table-column>
      <el-table-column label="分类" prop="categoryName"></el-table-column>
      <el-table-column label="发表时间" prop="createTime"> </el-table-column>
      <el-table-column label="状态" prop="state"></el-table-column>
      <el-table-column label="操作" width="100">
        <template #default="{ row }">
          <el-button
            :icon="Edit"
            circle
            plain
            type="primary"
            @click="onEditArticle(row)"
          ></el-button>
          <el-button
            :icon="Delete"
            circle
            plain
            type="danger"
            @click="onDeleteArticle(row)"
          ></el-button>
        </template>
      </el-table-column>
      <template #empty>
        <el-empty description="没有数据" />
      </template>
    </el-table>

    <!-- 分页 -->
     <el-pagination
      v-model:current-page="params.pageNum"
      v-model:page-size="params.pageSize"
      :page-sizes="[2, 3, 4, 5, 10]"
      layout="jumper, total, sizes, prev, pager, next"
      background
      :total="total"
      @size-change="onSizeChange"
      @current-change="onCurrentChange"
      style="margin-top: 20px; justify-content: flex-end"
    />

    <!-- 抽屉 -->
     <article-edit ref="articleEditRef" @success="onSuccess"></article-edit>
  </page-container>
</template>