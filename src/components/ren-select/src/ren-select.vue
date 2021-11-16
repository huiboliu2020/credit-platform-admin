<template>
    <el-select :size="size" :value="value+''" :disabled="isDisabled" @input="$emit('input', $event)" @change="$emit('change',$event)" :placeholder="placeholder"
               :clearable="clearable">
        <el-option :label="data.dictLabel" v-for="data in dataList" :key="data.dictValue" :value="data.dictValue"
                   v-if="hideValues.indexOf(data.dictValue) == -1" :disabled="disableValues.indexOf(data.dictValue) != -1">
            {{data.dictLabel}}
        </el-option>
    </el-select>
</template>
<script>
    import {getDictDataList} from '@/utils'

    export default {
        name: 'RenSelect',
        data() {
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
            size: String,
            // 需要禁用option的value值组成的数组
            disableValues: {
                type: Array,
                default: function () {
                    return [];
                }
            },
            // 需要隐藏的option的value值组成的数组
            hideValues: {
                type: Array,
                default: function () {
                    return [];
                }
            }
        }
    }
</script>
