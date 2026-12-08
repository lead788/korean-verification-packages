# korean-verification-packages — 채용·대출·회생·폐업 패키지 조회 (Korean hiring, loan and closure check packages)

[![npm](https://img.shields.io/npm/v/korean-verification-packages.svg)](https://www.npmjs.com/package/korean-verification-packages) [![license](https://img.shields.io/npm/l/korean-verification-packages.svg)](LICENSE)

**경력 검증, 운전직 채용, 사업자 대출, 개인회생, 연말정산, 폐업 정리용 묶음 조회를 본인 승인으로 받아오는 Node.js 라이브러리.** Bundled Korean checks for career verification, driver hiring, business loans, rehabilitation, year-end tax and closure.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-verification-packages) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-verification-packages) · [개발가이드](https://apick.app/dev_guide/data_pkg_career_verification?utm_source=github&utm_medium=lib&utm_campaign=korean-verification-packages) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-verification-packages) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-verification-packages)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-verification-packages)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-verification-packages
```

```js
const { requestPkgCareerVerification } = require('korean-verification-packages');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await requestPkgCareerVerification({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', year: 'sample-year', use_purpose: 'sample-use_purpose', submit_to: 'sample-submit_to', delivery: 'sample-delivery', telco: 'sample-telco' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-verification-packages)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-verification-packages)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-verification-packages)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-verification-packages)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await requestPkgCareerVerification({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', year: 'sample-year', use_purpose: 'sample-use_purpose', submit_to: 'sample-submit_to', delivery: 'sample-delivery', telco: 'sample-telco' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**경력 검증 패키지 조회 요청** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/req_pkg_career_verification/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","year":"sample-year","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery","telco":"sample-telco"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/req_pkg_career_verification \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","year":"sample-year","use_purpose":"sample-use_purpose","submit_to":"sample-submit_to","delivery":"sample-delivery","telco":"sample-telco"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [경력 검증 패키지 조회 요청 개발가이드](https://apick.app/dev_guide/data_pkg_career_verification?utm_source=github&utm_medium=lib&utm_campaign=korean-verification-packages)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-verification-packages` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-verification-packages').requestPkgCareerVerification({'name':'sample-name','birthDate':'sample-birthDate','phone':'sample-phone','authProvider':'sample-authProvider','year':'sample-year','use_purpose':'sample-use_purpose','submit_to':'sample-submit_to','delivery':'sample-delivery','telco':'sample-telco'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { requestPkgCareerVerification } = require('korean-verification-packages');

const result = await requestPkgCareerVerification({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', year: 'sample-year', use_purpose: 'sample-use_purpose', submit_to: 'sample-submit_to', delivery: 'sample-delivery', telco: 'sample-telco' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `requestPkgCareerVerification()` | 경력 검증 패키지 조회 요청 | 20P |
| `getPkgCareerVerification()` | 경력 검증 패키지 결과 조회 | 개발가이드 참고 |
| `requestPkgDriverHiringCheck()` | 운전직 채용 패키지 조회 요청 | 20P |
| `getPkgDriverHiringCheck()` | 운전직 채용 패키지 결과 조회 | 개발가이드 참고 |
| `requestPkgBusinessLoanCheck()` | 사업자 대출·정책자금 패키지 조회 요청 | 20P |
| `getPkgBusinessLoanCheck()` | 사업자 대출·정책자금 패키지 결과 조회 | 개발가이드 참고 |
| `requestPkgPersonalRehabilitationCheck()` | 개인회생·파산 신청 패키지 조회 요청 | 20P |
| `getPkgPersonalRehabilitationCheck()` | 개인회생·파산 신청 패키지 결과 조회 | 개발가이드 참고 |
| `requestPkgYearEndTaxCheck()` | 연말정산·종소세 패키지 조회 요청 | 20P |
| `getPkgYearEndTaxCheck()` | 연말정산·종소세 패키지 결과 조회 | 개발가이드 참고 |
| `requestPkgBusinessClosureCheck()` | 폐업 정리 패키지 조회 요청 | 20P |
| `getPkgBusinessClosureCheck()` | 폐업 정리 패키지 결과 조회 | 개발가이드 참고 |
| `waitForPkgCareerVerification(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForPkgDriverHiringCheck(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForPkgBusinessLoanCheck(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForPkgPersonalRehabilitationCheck(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForPkgYearEndTaxCheck(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForPkgBusinessClosureCheck(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `requestPkgCareerVerification(input, options?)` — 경력 검증 패키지 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `from` | string | 선택 | 조회 시작 연월(YYYY-MM). 기본 1988-01 |
| `to` | string | 선택 | 조회 종료 연월(YYYY-MM). 기본 이번 달 |
| `insuranceYears` | string | 선택 | 보험료 조회 연수(1~3). 기본 1 |
| `se` | string | 선택 | 구분 코드. 기본 01. 실측에서 확정한다. |
| `fromYm` | string | 선택 | 조회시작년월 YYYYMM. 기본 올해 1월 |
| `toYm` | string | 선택 | 조회종료년월 YYYYMM. 기본 이번 달 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |
| `year` | string | 필수 | 귀속연도 4자리(최근 5년) |
| `use_purpose` | string | 필수 | 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. |
| `submit_to` | string | 필수 | 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. |
| `delivery` | string | 필수 | 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. |
| `amount_open_yn` | string | 선택 | 금액 공개 여부 Y/N(생략 시 N) |
| `income_source_open_yn` | string | 선택 | 소득발생처 공개 여부 Y/N(생략 시 Y) |
| `withholding_all_print_yn` | string | 선택 | 원천징수의무자 전체 표시 Y/N(생략 시 N) |
| `address_open_yn` | string | 선택 | 주소 공개 여부 Y/N(생략 시 N) |
| `resno_open_yn` | string | 선택 | 주민등록번호 공개 여부 Y/N(생략 시 N) |
| `quantity` | string | 선택 | 발급희망수량 1~5(생략 시 1) |
| `email` | string | 선택 | 이메일(미입력 시 회원정보) |
| `fax_no` | string | 선택 | 팩스번호(팩스 발송 시 필수) |
| `format` | string | 선택 | 응답 형식(pdf=PDF만·j on=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |

### `getPkgCareerVerification(input, options?)` — 경력 검증 패키지 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestPkgDriverHiringCheck(input, options?)` — 운전직 채용 패키지 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `rrn` | string | 필수 | 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 |
| `licenseNo` | string | 필수 | 운전면허번호 12자리. 예: 111465276810 |
| `reason` | string | 선택 | 발급 사유. 신청서의 '용도' 칸에 들어간다. 생략하면 '기타' |

### `getPkgDriverHiringCheck(input, options?)` — 운전직 채용 패키지 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestPkgBusinessLoanCheck(input, options?)` — 사업자 대출·정책자금 패키지 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |
| `business_no` | string | 필수 | 사업자등록번호 10자리 |
| `engl_yn` | string | 선택 | 영문 증명 여부 Y/N(기본 N) |
| `use_purpose` | string | 필수 | 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. |
| `submit_to` | string | 필수 | 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. |
| `delivery` | string | 필수 | 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. |
| `quantity` | string | 선택 | 발급희망수량 1~5(생략 시 1) |
| `email` | string | 선택 | 이메일(미입력 시 회원정보) |
| `fax_no` | string | 선택 | 팩스번호(팩스 발송 시 필수) |
| `format` | string | 선택 | 응답 형식(pdf=PDF만·j on=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |
| `year` | string | 필수 | 귀속연도 4자리(최근 5년) |
| `period` | string | 선택 | 과세기간(1=1기, 2=2기, all=연간) |
| `cert_type` | string | 필수 | 증명 종류(B0006 납세증명서·B0010 해외이주용). 해외이주용은 ubmit_to 를 06 으로 보냅니다. |
| `start_month` | string | 선택 | 수납기간 시작월 2자리(01~12, 생략 시 01) |
| `end_month` | string | 선택 | 수납기간 종료월 2자리(01~12, 생략 시 12) |
| `itrf_cd` | string | 필수 | 세목 코드 2자리(10 종합소득세·41 부가가치세·99 기타) |
| `issuance` | string | 선택 | 발급유형(1 한글·2 영문, 생략 시 1) |
| `address` | string | 필수 | 납세자 주소(기본주소). 예: 서울특별시 구로구 디지털로 1 |
| `zipcode` | string | 선택 | 우편번호 5자리. 생략 가능 |
| `addressDetail` | string | 선택 | 상세주소. 예: 101동 1001호 |
| `purpose` | string | 선택 | 용도. 대금수령·해외이주·부동산신탁동기·기타 중 하나. 기본 기타 |
| `rrnoDisplay` | string | 선택 | 주민등록번호 표기. 전체표기 또는 일부표기. 기본 일부표기 |
| `payer` | string | 선택 | 납세자명. 생략하면 신청인 성명 |
| `unifiedNo` | string | 필수 | 통합납부번호 |
| `businessNo` | string | 필수 | 사업자등록번호 10자리 |
| `businessYear` | string | 선택 | 귀속연도 4자리. 없으면 지난해 |
| `from` | string | 선택 | 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 |
| `to` | string | 선택 | 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 |
| `agreed` | boolean | 선택 | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |

### `getPkgBusinessLoanCheck(input, options?)` — 사업자 대출·정책자금 패키지 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestPkgPersonalRehabilitationCheck(input, options?)` — 개인회생·파산 신청 패키지 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |
| `year` | string | 필수 | 귀속연도 4자리(최근 5년) |
| `use_purpose` | string | 필수 | 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. |
| `submit_to` | string | 필수 | 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. |
| `delivery` | string | 필수 | 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. |
| `amount_open_yn` | string | 선택 | 금액 공개 여부 Y/N(생략 시 N) |
| `income_source_open_yn` | string | 선택 | 소득발생처 공개 여부 Y/N(생략 시 Y) |
| `withholding_all_print_yn` | string | 선택 | 원천징수의무자 전체 표시 Y/N(생략 시 N) |
| `address_open_yn` | string | 선택 | 주소 공개 여부 Y/N(생략 시 N) |
| `resno_open_yn` | string | 선택 | 주민등록번호 공개 여부 Y/N(생략 시 N) |
| `quantity` | string | 선택 | 발급희망수량 1~5(생략 시 1) |
| `email` | string | 선택 | 이메일(미입력 시 회원정보) |
| `fax_no` | string | 선택 | 팩스번호(팩스 발송 시 필수) |
| `format` | string | 선택 | 응답 형식(pdf=PDF만·j on=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |
| `cert_type` | string | 필수 | 증명 종류(B0006 납세증명서·B0010 해외이주용). 해외이주용은 ubmit_to 를 06 으로 보냅니다. |
| `start_month` | string | 선택 | 수납기간 시작월 2자리(01~12, 생략 시 01) |
| `end_month` | string | 선택 | 수납기간 종료월 2자리(01~12, 생략 시 12) |
| `itrf_cd` | string | 필수 | 세목 코드 2자리(10 종합소득세·41 부가가치세·99 기타) |
| `issuance` | string | 선택 | 발급유형(1 한글·2 영문, 생략 시 1) |
| `address` | string | 필수 | 납세자 주소(기본주소). 예: 서울특별시 구로구 디지털로 1 |
| `zipcode` | string | 선택 | 우편번호 5자리. 생략 가능 |
| `addressDetail` | string | 선택 | 상세주소. 예: 101동 1001호 |
| `purpose` | string | 선택 | 용도. 대금수령·해외이주·부동산신탁동기·기타 중 하나. 기본 기타 |
| `rrnoDisplay` | string | 선택 | 주민등록번호 표기. 전체표기 또는 일부표기. 기본 일부표기 |
| `payer` | string | 선택 | 납세자명. 생략하면 신청인 성명 |
| `years` | string | 선택 | 납부내역 조회 연수(1~10). 기본 1 |
| `pdf` | boolean | 선택 | true 이면 증명서 PDF를 함께 발급합니다. 기본 fal e(조회만) |
| `purposeCd` | string | 선택 | 발급 용도 코드. 기본 01(본인확인용) |
| `submitTarget` | string | 선택 | 제출할 기관명. 기본 공란 |
| `sido` | string | 필수 | 주민등록 주소지의 시도(예: 서울특별시) |
| `sigungu` | string | 필수 | 주민등록 주소지의 시군구(예: 구로구) |
| `includeAddressHistory` | string | 선택 | Y 이면 과거 주소 변동 이력을 포함한다. 기본 N |
| `includeHousehold` | string | 선택 | Y 이면 세대원 전체를 포함한다. 기본 Y |
| `includePersonalHistory` | string | 선택 | Y 이면 개인 인적사항 변동 이력을 포함한다. 기본 N |
| `incomeYears` | string | 선택 | 조회 연수(1~5). 기본 1 |
| `carNumber` | string | 필수 | 자동차 등록번호. 예: 12가1234 |
| `ownerName` | string | 필수 | 차량 소유자명. 법인차는 법인명(예: 주식회사 에이픽)을 씁니다. (주)·주식회사·띄어쓰기 표기가 달라도 자동으로 변형해 대조합니다. 소유자 주민(법인)등록번호는 입력하지 않습니다. |
| `privacy` | string | 선택 | 소유자 주민등록번호 공개 여부. 공개·비공개·비공개(주민번호)·비공개(사용본거지). 기본 비공개(주민번호) |
| `scope` | string | 선택 | 자동차 등록내역 표시. 전체 내역 또는 최종 내역. 기본 전체 내역 |
| `admdstCd` | string | 선택 | 사용본거지 법정동코드. 생략 가능 |
| `rrn` | string | 필수 | 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. |
| `add_info` | string | 필수 | 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) |
| `add_name` | string | 선택 | 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. |
| `add_cntr` | string | 선택 | 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. |
| `issue_reason` | string | 선택 | 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) |

### `getPkgPersonalRehabilitationCheck(input, options?)` — 개인회생·파산 신청 패키지 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestPkgYearEndTaxCheck(input, options?)` — 연말정산·종소세 패키지 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `incomeYears` | string | 선택 | 조회 연수(1~5). 기본 1 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |
| `years` | string | 선택 | 조회 연수(1~5). 기본 1 |
| `year` | string | 필수 | 귀속연도 4자리(최근 5년) |
| `use_purpose` | string | 필수 | 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. |
| `submit_to` | string | 필수 | 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. |
| `delivery` | string | 필수 | 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. |
| `address_open_yn` | string | 선택 | 주소 공개 여부 Y/N(생략 시 N) |
| `resno_open_yn` | string | 선택 | 주민등록번호 공개 여부 Y/N(생략 시 N) |
| `quantity` | string | 선택 | 발급희망수량 1~5(생략 시 1) |
| `email` | string | 선택 | 이메일(미입력 시 회원정보) |
| `fax_no` | string | 선택 | 팩스번호(팩스 발송 시 필수) |
| `format` | string | 선택 | 응답 형식(pdf=PDF만·j on=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |
| `purposeCd` | string | 선택 | 발급 용도 코드. 기본 01(본인확인용) |
| `submitTarget` | string | 선택 | 제출할 기관명. 기본 공란 |
| `sido` | string | 필수 | 주민등록 주소지의 시도(예: 서울특별시) |
| `sigungu` | string | 필수 | 주민등록 주소지의 시군구(예: 구로구) |
| `includeAddressHistory` | string | 선택 | Y 이면 과거 주소 변동 이력을 포함한다. 기본 N |
| `includeHousehold` | string | 선택 | Y 이면 세대원 전체를 포함한다. 기본 Y |

### `getPkgYearEndTaxCheck(input, options?)` — 연말정산·종소세 패키지 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestPkgBusinessClosureCheck(input, options?)` — 폐업 정리 패키지 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |
| `business_no` | string | 필수 | 사업자등록번호 10자리 |
| `engl_yn` | string | 선택 | 영문 증명 여부 Y/N(기본 N) |
| `use_purpose` | string | 필수 | 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. |
| `submit_to` | string | 필수 | 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. |
| `delivery` | string | 필수 | 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. |
| `quantity` | string | 선택 | 발급희망수량 1~5(생략 시 1) |
| `email` | string | 선택 | 이메일(미입력 시 회원정보) |
| `fax_no` | string | 선택 | 팩스번호(팩스 발송 시 필수) |
| `format` | string | 선택 | 응답 형식(pdf=PDF만·j on=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |
| `years` | string | 선택 | 조회 연수(1~10). 기본 1 |
| `year` | string | 필수 | 귀속연도 4자리(최근 5년) |
| `period` | string | 선택 | 과세기간(1=1기, 2=2기, all=연간) |
| `cert_type` | string | 필수 | 증명 종류(B0006 납세증명서·B0010 해외이주용). 해외이주용은 ubmit_to 를 06 으로 보냅니다. |
| `start_month` | string | 선택 | 수납기간 시작월 2자리(01~12, 생략 시 01) |
| `end_month` | string | 선택 | 수납기간 종료월 2자리(01~12, 생략 시 12) |
| `itrf_cd` | string | 필수 | 세목 코드 2자리(10 종합소득세·41 부가가치세·99 기타) |
| `issuance` | string | 선택 | 발급유형(1 한글·2 영문, 생략 시 1) |
| `unifiedNo` | string | 필수 | 통합납부번호 |
| `businessNo` | string | 필수 | 사업자등록번호 10자리 |
| `from` | string | 선택 | 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 |
| `to` | string | 선택 | 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 |
| `agreed` | boolean | 선택 | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |

### `getPkgBusinessClosureCheck(input, options?)` — 폐업 정리 패키지 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## 승인 후 결과 받기 — `waitForPkgCareerVerification`

```js
const { requestPkgCareerVerification, waitForPkgCareerVerification } = require('korean-verification-packages');
const accepted = await requestPkgCareerVerification({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', year: 'sample-year', use_purpose: 'sample-use_purpose', submit_to: 'sample-submit_to', delivery: 'sample-delivery', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForPkgCareerVerification(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForPkgDriverHiringCheck`

```js
const { requestPkgDriverHiringCheck, waitForPkgDriverHiringCheck } = require('korean-verification-packages');
const accepted = await requestPkgDriverHiringCheck({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', rrn: 'sample-rrn', licenseNo: 'sample-licenseNo', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForPkgDriverHiringCheck(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForPkgBusinessLoanCheck`

```js
const { requestPkgBusinessLoanCheck, waitForPkgBusinessLoanCheck } = require('korean-verification-packages');
const accepted = await requestPkgBusinessLoanCheck({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', business_no: 'sample-business_no', use_purpose: 'sample-use_purpose', submit_to: 'sample-submit_to', delivery: 'sample-delivery', year: 'sample-year', cert_type: 'sample-cert_type', itrf_cd: 'sample-itrf_cd', address: 'sample-address', unifiedNo: 'sample-unifiedNo', businessNo: 'sample-businessNo', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForPkgBusinessLoanCheck(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForPkgPersonalRehabilitationCheck`

```js
const { requestPkgPersonalRehabilitationCheck, waitForPkgPersonalRehabilitationCheck } = require('korean-verification-packages');
const accepted = await requestPkgPersonalRehabilitationCheck({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', year: 'sample-year', use_purpose: 'sample-use_purpose', submit_to: 'sample-submit_to', delivery: 'sample-delivery', cert_type: 'sample-cert_type', itrf_cd: 'sample-itrf_cd', address: 'sample-address', sido: 'sample-sido', sigungu: 'sample-sigungu', carNumber: 'sample-carNumber', ownerName: 'sample-ownerName', rrn: 'sample-rrn', add_info: 'sample-add_info', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForPkgPersonalRehabilitationCheck(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForPkgYearEndTaxCheck`

```js
const { requestPkgYearEndTaxCheck, waitForPkgYearEndTaxCheck } = require('korean-verification-packages');
const accepted = await requestPkgYearEndTaxCheck({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', year: 'sample-year', use_purpose: 'sample-use_purpose', submit_to: 'sample-submit_to', delivery: 'sample-delivery', sido: 'sample-sido', sigungu: 'sample-sigungu', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForPkgYearEndTaxCheck(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForPkgBusinessClosureCheck`

```js
const { requestPkgBusinessClosureCheck, waitForPkgBusinessClosureCheck } = require('korean-verification-packages');
const accepted = await requestPkgBusinessClosureCheck({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', business_no: 'sample-business_no', use_purpose: 'sample-use_purpose', submit_to: 'sample-submit_to', delivery: 'sample-delivery', year: 'sample-year', cert_type: 'sample-cert_type', itrf_cd: 'sample-itrf_cd', unifiedNo: 'sample-unifiedNo', businessNo: 'sample-businessNo', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForPkgBusinessClosureCheck(accepted.data.transactionId);
```

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-verification-packages) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**어떻게 동작하나요?**

접수 함수로 인증 요청을 보내면 사용자가 휴대폰에서 승인합니다. 승인과 결과 준비가 끝날 때까지 wait 함수가 기다린 뒤 결과를 돌려줍니다. 승인 유효시간은 5분입니다.

**본인 명의가 아니어도 되나요?**

아니요. 조회 대상 본인이 본인 명의 휴대폰으로 승인해야 결과를 받을 수 있습니다.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-employment-cert | [npm](https://www.npmjs.com/package/korean-employment-cert) | [GitHub](https://github.com/lead788/korean-employment-cert) |
| korean-driver-license-check | [npm](https://www.npmjs.com/package/korean-driver-license-check) | [GitHub](https://github.com/lead788/korean-driver-license-check) |

## 링크

- [개발가이드](https://apick.app/dev_guide/data_pkg_career_verification?utm_source=github&utm_medium=lib&utm_campaign=korean-verification-packages)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-verification-packages)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
