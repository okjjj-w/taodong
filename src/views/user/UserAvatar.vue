<script setup>
import { ref } from 'vue'
import { Plus, Upload } from '@element-plus/icons-vue'

import { useUserStore } from '@/stores'
const userStore = useUserStore()
const uploadRef = ref()
// 用户头像地址
const imgUrl = ref(userStore.user.user_pic)
// 图片上传成功的回调函数
const onUploadFile = (file) => {
  const reader = new FileReader()  //生成预览图片
  reader.readAsDataURL(file.raw)
  reader.onload = () => {
    imgUrl.value = reader.result
  }
}

// 上传头像
import { userAvatarUploadService } from '@/api/user'
import { ElMessage } from 'element-plus'
const updateAvatar = async () => {
  let res = await userAvatarUploadService(imgUrl.value)
  ElMessage.success(res.message ? res.message : '修改成功')
  userStore.user.user_pic = imgUrl.value
}
</script>

<template>
  <page-container title="更换头像">
    <el-row>
      <el-col :span="12">
        <el-upload
          ref="uploadRef"
          class="avatar-uploader"
          :auto-upload="false"
          :show-file-list="false"
          :on-change="onUploadFile"
        >
          <img v-if="imgUrl" :src="imgUrl" class="avatar" />
          <img v-else src="@/assets/avatar.jpg" width="278" />
        </el-upload>
        <br />
        <el-button @click="uploadRef.$el.querySelector('input').click()"
        type="primary" :icon="Plus" size="large">
          选择图片
        </el-button>
        <el-button @click="updateAvatar()"
        type="success" :icon="Upload" size="large">
          上传头像
        </el-button>
      </el-col>
    </el-row>
  </page-container>
</template>

<style lang="scss" scoped>
.avatar-uploader {
  :deep() {
    .avatar {
      width: 278px;
      height: 278px;
      display: block;
    }
    .el-upload {
      border: 1px dashed var(--el-border-color);
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: var(--el-transition-duration-fast);
    }
    .el-upload:hover {
      border-color: var(--el-color-primary);
    }
    .el-icon.avatar-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 278px;
      height: 278px;
      text-align: center;
    }
  }
}
</style>