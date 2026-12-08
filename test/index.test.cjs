'use strict';

const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const lib = require('../src/index.cjs');

function serve(handler) {
	return new Promise(function (resolve) {
		const seen = [];
		const server = http.createServer(function (req, res) {
			let body = "";
			req.on("data", function (c) { body += c; });
			req.on("end", function () { seen.push({ method: req.method, url: req.url, auth: req.headers.authorization, body: body ? JSON.parse(body) : null }); handler(req, res, seen.length); });
		});
		server.listen(0, "127.0.0.1", function () { resolve({ server: server, seen: seen, base: "http://127.0.0.1:" + server.address().port }); });
	});
}
function ok(res) { res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { success: 1 }, api: { success: true, cost: 1 } })); }

test("requestPkgCareerVerification 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.requestPkgCareerVerification({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","year":"sample-year","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/req_pkg_career_verification");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","year":"sample-year","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery"});
	} finally { s.server.close(); }
});

test("getPkgCareerVerification 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.getPkgCareerVerification({"transactionId":"sample-transactionId"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/get_pkg_career_verification");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"transactionId":"sample-transactionId"});
	} finally { s.server.close(); }
});

test("requestPkgDriverHiringCheck 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.requestPkgDriverHiringCheck({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","rrn":"sample-rrn","licenseNo":"sample-licenseNo"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/req_pkg_driver_hiring_check");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","rrn":"sample-rrn","licenseNo":"sample-licenseNo"});
	} finally { s.server.close(); }
});

test("getPkgDriverHiringCheck 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.getPkgDriverHiringCheck({"transactionId":"sample-transactionId"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/get_pkg_driver_hiring_check");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"transactionId":"sample-transactionId"});
	} finally { s.server.close(); }
});

test("requestPkgBusinessLoanCheck 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.requestPkgBusinessLoanCheck({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","business_no":"sample-business_no","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery","year":"sample-year","cert_type":"sample-cert_type","itrf_cd":"sample-itrf_cd","address":"sample-address","unifiedNo":"sample-unifiedNo","businessNo":"sample-businessNo"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/req_pkg_business_loan_check");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","business_no":"sample-business_no","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery","year":"sample-year","cert_type":"sample-cert_type","itrf_cd":"sample-itrf_cd","address":"sample-address","unifiedNo":"sample-unifiedNo","businessNo":"sample-businessNo"});
	} finally { s.server.close(); }
});

test("getPkgBusinessLoanCheck 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.getPkgBusinessLoanCheck({"transactionId":"sample-transactionId"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/get_pkg_business_loan_check");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"transactionId":"sample-transactionId"});
	} finally { s.server.close(); }
});

test("requestPkgPersonalRehabilitationCheck 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.requestPkgPersonalRehabilitationCheck({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","year":"sample-year","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery","cert_type":"sample-cert_type","itrf_cd":"sample-itrf_cd","address":"sample-address","sido":"sample-sido","sigungu":"sample-sigungu","carNumber":"sample-carNumber","ownerName":"sample-ownerName","rrn":"sample-rrn","add_info":"sample-add_info"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/req_pkg_personal_rehabilitation_check");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","year":"sample-year","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery","cert_type":"sample-cert_type","itrf_cd":"sample-itrf_cd","address":"sample-address","sido":"sample-sido","sigungu":"sample-sigungu","carNumber":"sample-carNumber","ownerName":"sample-ownerName","rrn":"sample-rrn","add_info":"sample-add_info"});
	} finally { s.server.close(); }
});

test("getPkgPersonalRehabilitationCheck 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.getPkgPersonalRehabilitationCheck({"transactionId":"sample-transactionId"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/get_pkg_personal_rehabilitation_check");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"transactionId":"sample-transactionId"});
	} finally { s.server.close(); }
});

test("requestPkgYearEndTaxCheck 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.requestPkgYearEndTaxCheck({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","year":"sample-year","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery","sido":"sample-sido","sigungu":"sample-sigungu"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/req_pkg_year_end_tax_check");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","year":"sample-year","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery","sido":"sample-sido","sigungu":"sample-sigungu"});
	} finally { s.server.close(); }
});

test("getPkgYearEndTaxCheck 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.getPkgYearEndTaxCheck({"transactionId":"sample-transactionId"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/get_pkg_year_end_tax_check");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"transactionId":"sample-transactionId"});
	} finally { s.server.close(); }
});

test("requestPkgBusinessClosureCheck 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.requestPkgBusinessClosureCheck({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","business_no":"sample-business_no","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery","year":"sample-year","cert_type":"sample-cert_type","itrf_cd":"sample-itrf_cd","unifiedNo":"sample-unifiedNo","businessNo":"sample-businessNo"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/req_pkg_business_closure_check");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","business_no":"sample-business_no","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery","year":"sample-year","cert_type":"sample-cert_type","itrf_cd":"sample-itrf_cd","unifiedNo":"sample-unifiedNo","businessNo":"sample-businessNo"});
	} finally { s.server.close(); }
});

test("getPkgBusinessClosureCheck 은(는) 인증 헤더와 경로로 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		const result = await lib.getPkgBusinessClosureCheck({"transactionId":"sample-transactionId"}, { apiKey: "KEY", baseUrl: s.base });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen[0].method, "POST");
		assert.strictEqual(s.seen[0].url, "/rest/get_pkg_business_closure_check");
		assert.strictEqual(s.seen[0].auth, "Bearer KEY");
		assert.deepStrictEqual(s.seen[0].body, {"transactionId":"sample-transactionId"});
	} finally { s.server.close(); }
});

test("test 옵션은 /test 경로를 호출한다", async function () {
	const s = await serve(function (req, res) { ok(res); });
	try {
		await lib.requestPkgCareerVerification({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","year":"sample-year","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery"}, { apiKey: "KEY", baseUrl: s.base, test: true });
		assert.ok(s.seen[0].url.endsWith("/test"));
	} finally { s.server.close(); }
});

test("오류 응답은 ApickError 로 던진다", async function () {
	const s = await serve(function (req, res) { res.statusCode = 400; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { success: 0, error: "입력 오류", error_code: "BAD_INPUT" }, api: { success: true, cost: 0 } })); });
	try {
		await assert.rejects(lib.requestPkgCareerVerification({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","year":"sample-year","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery"}, { apiKey: "KEY", baseUrl: s.base }), function (e) { return e instanceof lib.ApickError && e.code === "BAD_INPUT" && e.status === 400; });
	} finally { s.server.close(); }
});

test("인증키가 없으면 호출 전에 실패한다", async function () {
	const saved = process.env.APICK_API_KEY; delete process.env.APICK_API_KEY;
	try {
		await assert.rejects(lib.requestPkgCareerVerification({"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","year":"sample-year","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery"}, { baseUrl: "http://127.0.0.1:1" }), function (e) { return e.code === "API_KEY_MISSING"; });
	} finally { if (saved) process.env.APICK_API_KEY = saved; }
});

test("waitForPkgCareerVerification 는 처리 중이면 반복해서 조회한다", async function () {
	const s = await serve(function (req, res, n) { if (n < 2) { res.statusCode = 200; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { status: "AUTH_WAITING", resultAvailable: false, success: 0 } })); } else { ok(res); } });
	try {
		const result = await lib.waitForPkgCareerVerification("ID1", { apiKey: "KEY", baseUrl: s.base, intervalMs: 5 });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen.length, 2);
	} finally { s.server.close(); }
});

test("waitForPkgDriverHiringCheck 는 처리 중이면 반복해서 조회한다", async function () {
	const s = await serve(function (req, res, n) { if (n < 2) { res.statusCode = 200; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { status: "AUTH_WAITING", resultAvailable: false, success: 0 } })); } else { ok(res); } });
	try {
		const result = await lib.waitForPkgDriverHiringCheck("ID1", { apiKey: "KEY", baseUrl: s.base, intervalMs: 5 });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen.length, 2);
	} finally { s.server.close(); }
});

test("waitForPkgBusinessLoanCheck 는 처리 중이면 반복해서 조회한다", async function () {
	const s = await serve(function (req, res, n) { if (n < 2) { res.statusCode = 200; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { status: "AUTH_WAITING", resultAvailable: false, success: 0 } })); } else { ok(res); } });
	try {
		const result = await lib.waitForPkgBusinessLoanCheck("ID1", { apiKey: "KEY", baseUrl: s.base, intervalMs: 5 });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen.length, 2);
	} finally { s.server.close(); }
});

test("waitForPkgPersonalRehabilitationCheck 는 처리 중이면 반복해서 조회한다", async function () {
	const s = await serve(function (req, res, n) { if (n < 2) { res.statusCode = 200; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { status: "AUTH_WAITING", resultAvailable: false, success: 0 } })); } else { ok(res); } });
	try {
		const result = await lib.waitForPkgPersonalRehabilitationCheck("ID1", { apiKey: "KEY", baseUrl: s.base, intervalMs: 5 });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen.length, 2);
	} finally { s.server.close(); }
});

test("waitForPkgYearEndTaxCheck 는 처리 중이면 반복해서 조회한다", async function () {
	const s = await serve(function (req, res, n) { if (n < 2) { res.statusCode = 200; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { status: "AUTH_WAITING", resultAvailable: false, success: 0 } })); } else { ok(res); } });
	try {
		const result = await lib.waitForPkgYearEndTaxCheck("ID1", { apiKey: "KEY", baseUrl: s.base, intervalMs: 5 });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen.length, 2);
	} finally { s.server.close(); }
});

test("waitForPkgBusinessClosureCheck 는 처리 중이면 반복해서 조회한다", async function () {
	const s = await serve(function (req, res, n) { if (n < 2) { res.statusCode = 200; res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ data: { status: "AUTH_WAITING", resultAvailable: false, success: 0 } })); } else { ok(res); } });
	try {
		const result = await lib.waitForPkgBusinessClosureCheck("ID1", { apiKey: "KEY", baseUrl: s.base, intervalMs: 5 });
		assert.strictEqual(result.api.success, true);
		assert.strictEqual(s.seen.length, 2);
	} finally { s.server.close(); }
});
