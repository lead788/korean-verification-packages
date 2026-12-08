'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestPkgCareerVerification: { path: "/rest/req_pkg_career_verification", method: "POST" },
	getPkgCareerVerification: { path: "/rest/get_pkg_career_verification", method: "POST" },
	requestPkgDriverHiringCheck: { path: "/rest/req_pkg_driver_hiring_check", method: "POST" },
	getPkgDriverHiringCheck: { path: "/rest/get_pkg_driver_hiring_check", method: "POST" },
	requestPkgBusinessLoanCheck: { path: "/rest/req_pkg_business_loan_check", method: "POST" },
	getPkgBusinessLoanCheck: { path: "/rest/get_pkg_business_loan_check", method: "POST" },
	requestPkgPersonalRehabilitationCheck: { path: "/rest/req_pkg_personal_rehabilitation_check", method: "POST" },
	getPkgPersonalRehabilitationCheck: { path: "/rest/get_pkg_personal_rehabilitation_check", method: "POST" },
	requestPkgYearEndTaxCheck: { path: "/rest/req_pkg_year_end_tax_check", method: "POST" },
	getPkgYearEndTaxCheck: { path: "/rest/get_pkg_year_end_tax_check", method: "POST" },
	requestPkgBusinessClosureCheck: { path: "/rest/req_pkg_business_closure_check", method: "POST" },
	getPkgBusinessClosureCheck: { path: "/rest/get_pkg_business_closure_check", method: "POST" },
};

/** 경력 검증 패키지 조회 요청 */
function requestPkgCareerVerification(input, options) {
	return request(OPS.requestPkgCareerVerification, input, options);
}

/** 경력 검증 패키지 결과 조회 */
function getPkgCareerVerification(input, options) {
	return request(OPS.getPkgCareerVerification, input, options);
}

/** 운전직 채용 패키지 조회 요청 */
function requestPkgDriverHiringCheck(input, options) {
	return request(OPS.requestPkgDriverHiringCheck, input, options);
}

/** 운전직 채용 패키지 결과 조회 */
function getPkgDriverHiringCheck(input, options) {
	return request(OPS.getPkgDriverHiringCheck, input, options);
}

/** 사업자 대출·정책자금 패키지 조회 요청 */
function requestPkgBusinessLoanCheck(input, options) {
	return request(OPS.requestPkgBusinessLoanCheck, input, options);
}

/** 사업자 대출·정책자금 패키지 결과 조회 */
function getPkgBusinessLoanCheck(input, options) {
	return request(OPS.getPkgBusinessLoanCheck, input, options);
}

/** 개인회생·파산 신청 패키지 조회 요청 */
function requestPkgPersonalRehabilitationCheck(input, options) {
	return request(OPS.requestPkgPersonalRehabilitationCheck, input, options);
}

/** 개인회생·파산 신청 패키지 결과 조회 */
function getPkgPersonalRehabilitationCheck(input, options) {
	return request(OPS.getPkgPersonalRehabilitationCheck, input, options);
}

/** 연말정산·종소세 패키지 조회 요청 */
function requestPkgYearEndTaxCheck(input, options) {
	return request(OPS.requestPkgYearEndTaxCheck, input, options);
}

/** 연말정산·종소세 패키지 결과 조회 */
function getPkgYearEndTaxCheck(input, options) {
	return request(OPS.getPkgYearEndTaxCheck, input, options);
}

/** 폐업 정리 패키지 조회 요청 */
function requestPkgBusinessClosureCheck(input, options) {
	return request(OPS.requestPkgBusinessClosureCheck, input, options);
}

/** 폐업 정리 패키지 결과 조회 */
function getPkgBusinessClosureCheck(input, options) {
	return request(OPS.getPkgBusinessClosureCheck, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForPkgCareerVerification(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getPkgCareerVerification({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForPkgDriverHiringCheck(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getPkgDriverHiringCheck({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForPkgBusinessLoanCheck(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getPkgBusinessLoanCheck({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForPkgPersonalRehabilitationCheck(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getPkgPersonalRehabilitationCheck({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForPkgYearEndTaxCheck(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getPkgYearEndTaxCheck({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForPkgBusinessClosureCheck(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getPkgBusinessClosureCheck({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestPkgCareerVerification: bind(requestPkgCareerVerification),
		getPkgCareerVerification: bind(getPkgCareerVerification),
		requestPkgDriverHiringCheck: bind(requestPkgDriverHiringCheck),
		getPkgDriverHiringCheck: bind(getPkgDriverHiringCheck),
		requestPkgBusinessLoanCheck: bind(requestPkgBusinessLoanCheck),
		getPkgBusinessLoanCheck: bind(getPkgBusinessLoanCheck),
		requestPkgPersonalRehabilitationCheck: bind(requestPkgPersonalRehabilitationCheck),
		getPkgPersonalRehabilitationCheck: bind(getPkgPersonalRehabilitationCheck),
		requestPkgYearEndTaxCheck: bind(requestPkgYearEndTaxCheck),
		getPkgYearEndTaxCheck: bind(getPkgYearEndTaxCheck),
		requestPkgBusinessClosureCheck: bind(requestPkgBusinessClosureCheck),
		getPkgBusinessClosureCheck: bind(getPkgBusinessClosureCheck),
		waitForPkgCareerVerification: function (id, options) { return waitForPkgCareerVerification(id, Object.assign({}, base, options)); },
		waitForPkgDriverHiringCheck: function (id, options) { return waitForPkgDriverHiringCheck(id, Object.assign({}, base, options)); },
		waitForPkgBusinessLoanCheck: function (id, options) { return waitForPkgBusinessLoanCheck(id, Object.assign({}, base, options)); },
		waitForPkgPersonalRehabilitationCheck: function (id, options) { return waitForPkgPersonalRehabilitationCheck(id, Object.assign({}, base, options)); },
		waitForPkgYearEndTaxCheck: function (id, options) { return waitForPkgYearEndTaxCheck(id, Object.assign({}, base, options)); },
		waitForPkgBusinessClosureCheck: function (id, options) { return waitForPkgBusinessClosureCheck(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestPkgCareerVerification;
module.exports.default = requestPkgCareerVerification;
Object.assign(module.exports, { requestPkgCareerVerification, getPkgCareerVerification, requestPkgDriverHiringCheck, getPkgDriverHiringCheck, requestPkgBusinessLoanCheck, getPkgBusinessLoanCheck, requestPkgPersonalRehabilitationCheck, getPkgPersonalRehabilitationCheck, requestPkgYearEndTaxCheck, getPkgYearEndTaxCheck, requestPkgBusinessClosureCheck, getPkgBusinessClosureCheck, waitForPkgCareerVerification, waitForPkgDriverHiringCheck, waitForPkgBusinessLoanCheck, waitForPkgPersonalRehabilitationCheck, waitForPkgYearEndTaxCheck, waitForPkgBusinessClosureCheck, createClient, ApickError });
