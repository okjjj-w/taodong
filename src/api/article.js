import request from '@/utils/request'

// 文章分类列表查询
export const articleCategoryListService = () => {
  return request.get('/category')
}

// 添加分类
export const articleCategoryAddService = (categoryData) => {
  return request.post('/category', categoryData)
}

// 编辑分类
export const articleCategoryUpdateService = (categoryData) => {
  return request.put('/category', categoryData)
}

// 删除
export const articleCategoryDeleteService = (id) => {
  return request.delete('/category?id=' + id)
}

// 文章列表查询
export const articleListService = (params) => {
  return request.get('/article', {params: params})
}

// 添加文章
export const artPublishService = (article) =>
  request.post('/article', article)

// 获取指定文章
export const artGetDetailService = (id) =>
  request.get('/article/detail?id=' + id)

// 修改文章
export const artUpdateService = (articleData) =>
  request.put('/article', articleData)

// 删除文章
export const artDeleteService = (id) =>
  request.delete('/article?id=' + id)