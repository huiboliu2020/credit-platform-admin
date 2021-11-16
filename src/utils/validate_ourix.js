export default {
	isEmail (s) {
		return /^([a-zA-Z0-9._-])+@([a-zA-Z0-9_-])+((.[a-zA-Z0-9_-]{2,3}){1,2})$/.test(s)
	},
	isMobilePhoneNumber (s) {
		return /^1[2-9]{1}[0-9]{9}$/.test(s)
	},
	isFixedPhoneNumber (s) {
		return /^([0-9]{3,4}-)?[0-9]{7,8}$/.test(s)
	},
	isPhoneNumber (s){
		return this.isMobilePhoneNumber(s) || this.isFixedPhoneNumber(s)
	},
	isURL (s) {
		return /^http[s]?:\/\/.*/.test(s)
	},
	isPositiveNumber (s) {
		return this.isPositiveFloat(s) || this.isPositiveInteger(s)
	},
	isPositiveInteger (s) {
		return /^[1-9]\d*$/.test(s)
	},
	isPositiveFloat (s) {
		return /^[1-9]\d*\.\d*|0\.\d*[1-9]\d*$/.test(s)
	},
	isIntegerIncludeZero (s) {
		return /^-?[1-9]\d*$/.test(s) || s == 0
	}
}