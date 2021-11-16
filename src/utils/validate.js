/**
 * 邮箱
 * @param s
 * @returns {boolean}
 */
export function isEmail (s) {
  return /^([a-zA-Z0-9._-])+@([a-zA-Z0-9_-])+((.[a-zA-Z0-9_-]{2,3}){1,2})$/.test(s)
}

/**
 * 手机号码
 * @param s
 * @returns {boolean}
 */
export function isMobile (s) {
  return /^1[0-9]{10}$/.test(s)
}

/**
 * 电话号码
 * @param s
 * @returns {boolean}
 */
export function isPhone (s) {
  return /^([0-9]{3,4}-)?[0-9]{7,8}$/.test(s)
}

/**
 * URL地址
 * @param s
 * @returns {boolean}
 */
export function isURL (s) {
  return /^http[s]?:\/\/.*/.test(s)
}

/**
 * 身份证号码校验
 * @param idCard
 * @returns {boolean}
 */
export function isIdCard (idCard) {
  return /^[1-9]\d{7}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}$|^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}([0-9]|X)$/.test(idCard)
}

/**
 * 根据身份证号码获取出生日期
 * @param idCard
 * @returns {string}
 */
export function getBirth (idCard) {
  let birthday = ''
  if (idCard != null && idCard !== '') {
    if (idCard.length === 15) {
      birthday = '19' + idCard.substring(6, 12)
    } else if (idCard.length === 18) {
      birthday = idCard.substring(6, 14)
    }
    birthday = birthday.replace(/(.{4})(.{2})/, '$1-$2-')
  }
  return birthday
}

/**
 * 根据身份证号码获取性别(1-男;2-女)
 * @param idCard
 * @returns {string}
 */
export function getSex (idCard) {
  let sexStr = ''
  if (idCard != null && idCard !== '') {
    if (idCard.length === 15 || idCard.length === 18) {
      if (parseInt(idCard.slice(-2, -1)) % 2 === 1) {
        sexStr = '1'
      } else {
        sexStr = '2'
      }
    }
  }
  return sexStr
}

/**
 * 根据身份证号码获取性别(0-男;1-女)-适用于字典(gender)
 * @param idCard
 * @returns {string}
 */
export function getGender (idCard) {
  let gender = ''
  if (idCard != null && idCard !== '') {
    if (idCard.length === 15 || idCard.length === 18) {
      if (parseInt(idCard.slice(-2, -1)) % 2 === 1) {
        gender = '0'
      } else {
        gender = '1'
      }
    }
  }
  return gender
}

/**
 * 重写四舍五入的方法
 * @param num 表示需要四舍五入的小数
 * @param s 表示需要保留几位小数
 * @returns {string}
 */
export function toFixed (num, s) {
  let times = ''
  times = Math.pow(10, s)
  let des = num * times + 0.5
  des = parseInt(des, 10) / times
  return des + ''
}
