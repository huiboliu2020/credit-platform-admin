<template>
    <el-select :key="keyName" :value="value+''" :disabled="isDisabled" @input="$emit('input', $event)" @change="$emit('change',$event)" :placeholder="placeholder" :clearable="clearable">
        <el-option :label="data.dictLabel" v-for="data in dataList" :key="data.dictValue" :value ="data.dictValue">{{data.dictLabel}}</el-option>
    </el-select>
</template>
<script>
import { getDictDataList } from '@/utils'
export default {
  name: 'CustomSelect',
  data () {
    return {
      dataList: getDictDataList(this.dictType)
    }
  },
  props: {
    value: [Number, String],
    dictType: String,
    placeholder: String,
	  isDisabled: Boolean,
    clearable: Boolean,
    keyName: String
  }

}
</script>
