export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestPkgCareerVerificationInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 조회 시작 연월(YYYY-MM). 기본 1988-01 */
	from?: string;
	/** 조회 종료 연월(YYYY-MM). 기본 이번 달 */
	to?: string;
	/** 보험료 조회 연수(1~3). 기본 1 */
	insuranceYears?: string;
	/** 구분 코드. 기본 01. 실측에서 확정한다. */
	se?: string;
	/** 조회시작년월 YYYYMM. 기본 올해 1월 */
	fromYm?: string;
	/** 조회종료년월 YYYYMM. 기본 이번 달 */
	toYm?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 귀속연도 4자리(최근 5년) */
	year: string;
	/** 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. */
	use_purpose: string;
	/** 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. */
	submit_to: string;
	/** 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. */
	delivery: string;
	/** 금액 공개 여부 Y/N(생략 시 N) */
	amount_open_yn?: string;
	/** 소득발생처 공개 여부 Y/N(생략 시 Y) */
	income_source_open_yn?: string;
	/** 원천징수의무자 전체 표시 Y/N(생략 시 N) */
	withholding_all_print_yn?: string;
	/** 주소 공개 여부 Y/N(생략 시 N) */
	address_open_yn?: string;
	/** 주민등록번호 공개 여부 Y/N(생략 시 N) */
	resno_open_yn?: string;
	/** 발급희망수량 1~5(생략 시 1) */
	quantity?: string;
	/** 이메일(미입력 시 회원정보) */
	email?: string;
	/** 팩스번호(팩스 발송 시 필수) */
	fax_no?: string;
	/** 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) */
	format?: string;
}
/** 경력 검증 패키지 조회 요청 */
export function requestPkgCareerVerification(input: RequestPkgCareerVerificationInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetPkgCareerVerificationInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 경력 검증 패키지 결과 조회 */
export function getPkgCareerVerification(input: GetPkgCareerVerificationInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestPkgDriverHiringCheckInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 조회자 본인의 주민등록번호 13자리 또는 뒤 7자리 */
	rrn: string;
	/** 운전면허번호 12자리. 예: 111465276810 */
	licenseNo: string;
	/** 발급 사유. 신청서의 '용도' 칸에 들어간다. 생략하면 '기타' */
	reason?: string;
}
/** 운전직 채용 패키지 조회 요청 */
export function requestPkgDriverHiringCheck(input: RequestPkgDriverHiringCheckInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetPkgDriverHiringCheckInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 운전직 채용 패키지 결과 조회 */
export function getPkgDriverHiringCheck(input: GetPkgDriverHiringCheckInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestPkgBusinessLoanCheckInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 사업자등록번호 10자리 */
	business_no: string;
	/** 영문 증명 여부 Y/N(기본 N) */
	engl_yn?: string;
	/** 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. */
	use_purpose: string;
	/** 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. */
	submit_to: string;
	/** 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. */
	delivery: string;
	/** 발급희망수량 1~5(생략 시 1) */
	quantity?: string;
	/** 이메일(미입력 시 회원정보) */
	email?: string;
	/** 팩스번호(팩스 발송 시 필수) */
	fax_no?: string;
	/** 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) */
	format?: string;
	/** 귀속연도 4자리(최근 5년) */
	year: string;
	/** 과세기간(1=1기, 2=2기, all=연간) */
	period?: string;
	/** 증명 종류(선택·B0006 납세증명서·B0010 해외이주용). 보내지 않으면 B0006 입니다. 해외이주용은 submit_to 를 06 으로 보냅니다. */
	cert_type: string;
	/** 수납기간 시작월 2자리(01~12, 생략 시 01) */
	start_month?: string;
	/** 수납기간 종료월 2자리(01~12, 생략 시 12) */
	end_month?: string;
	/** 세목 코드 2자리(10 종합소득세·41 부가가치세·99 기타) */
	itrf_cd: string;
	/** 발급유형(1 한글·2 영문, 생략 시 1) */
	issuance?: string;
	/** 납세자 주소(기본주소). 예: 서울특별시 구로구 디지털로 1 */
	address: string;
	/** 우편번호 5자리. 생략 가능 */
	zipcode?: string;
	/** 상세주소. 예: 101동 1001호 */
	addressDetail?: string;
	/** 용도. 대금수령·해외이주·부동산신탁동기·기타 중 하나. 기본 기타 */
	purpose?: string;
	/** 주민등록번호 표기. 전체표기 또는 일부표기. 기본 일부표기 */
	rrnoDisplay?: string;
	/** 납세자명. 생략하면 신청인 성명 */
	payer?: string;
	/** 통합납부번호 */
	unifiedNo: string;
	/** 사업자등록번호 10자리 */
	businessNo: string;
	/** 귀속연도 4자리. 없으면 지난해 */
	businessYear?: string;
	/** 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 */
	from?: string;
	/** 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 */
	to?: string;
	/** 바인딩이 없을 때 사업자 정보 확인에 동의하면 true */
	agreed?: boolean;
}
/** 사업자 대출·정책자금 패키지 조회 요청 */
export function requestPkgBusinessLoanCheck(input: RequestPkgBusinessLoanCheckInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetPkgBusinessLoanCheckInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 사업자 대출·정책자금 패키지 결과 조회 */
export function getPkgBusinessLoanCheck(input: GetPkgBusinessLoanCheckInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestPkgPersonalRehabilitationCheckInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 귀속연도 4자리(최근 5년) */
	year: string;
	/** 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. */
	use_purpose: string;
	/** 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. */
	submit_to: string;
	/** 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. */
	delivery: string;
	/** 금액 공개 여부 Y/N(생략 시 N) */
	amount_open_yn?: string;
	/** 소득발생처 공개 여부 Y/N(생략 시 Y) */
	income_source_open_yn?: string;
	/** 원천징수의무자 전체 표시 Y/N(생략 시 N) */
	withholding_all_print_yn?: string;
	/** 주소 공개 여부 Y/N(생략 시 N) */
	address_open_yn?: string;
	/** 주민등록번호 공개 여부 Y/N(생략 시 N) */
	resno_open_yn?: string;
	/** 발급희망수량 1~5(생략 시 1) */
	quantity?: string;
	/** 이메일(미입력 시 회원정보) */
	email?: string;
	/** 팩스번호(팩스 발송 시 필수) */
	fax_no?: string;
	/** 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) */
	format?: string;
	/** 증명 종류(선택·B0006 납세증명서·B0010 해외이주용). 보내지 않으면 B0006 입니다. 해외이주용은 submit_to 를 06 으로 보냅니다. */
	cert_type: string;
	/** 수납기간 시작월 2자리(01~12, 생략 시 01) */
	start_month?: string;
	/** 수납기간 종료월 2자리(01~12, 생략 시 12) */
	end_month?: string;
	/** 세목 코드 2자리(10 종합소득세·41 부가가치세·99 기타) */
	itrf_cd: string;
	/** 발급유형(1 한글·2 영문, 생략 시 1) */
	issuance?: string;
	/** 납세자 주소(기본주소). 예: 서울특별시 구로구 디지털로 1 */
	address: string;
	/** 우편번호 5자리. 생략 가능 */
	zipcode?: string;
	/** 상세주소. 예: 101동 1001호 */
	addressDetail?: string;
	/** 용도. 대금수령·해외이주·부동산신탁동기·기타 중 하나. 기본 기타 */
	purpose?: string;
	/** 주민등록번호 표기. 전체표기 또는 일부표기. 기본 일부표기 */
	rrnoDisplay?: string;
	/** 납세자명. 생략하면 신청인 성명 */
	payer?: string;
	/** 납부내역 조회 연수(1~10). 기본 1 */
	years?: string;
	/** true 이면 증명서 PDF를 함께 발급합니다. 기본 false(조회만) */
	pdf?: boolean;
	/** 발급 용도 코드. 기본 01(본인확인용) */
	purposeCd?: string;
	/** 제출할 기관명. 기본 공란 */
	submitTarget?: string;
	/** 주민등록 주소지의 시도(예: 서울특별시) */
	sido: string;
	/** 주민등록 주소지의 시군구(예: 구로구) */
	sigungu: string;
	/** Y 이면 과거 주소 변동 이력을 포함한다. 기본 N */
	includeAddressHistory?: string;
	/** Y 이면 세대원 전체를 포함한다. 기본 Y */
	includeHousehold?: string;
	/** Y 이면 개인 인적사항 변동 이력을 포함한다. 기본 N */
	includePersonalHistory?: string;
	/** 조회 연수(1~5). 기본 1 */
	incomeYears?: string;
	/** 자동차 등록번호. 예: 12가1234 */
	carNumber: string;
	/** 차량 소유자명. 법인차는 법인명(예: 주식회사 에이픽)을 씁니다. (주)·주식회사·띄어쓰기 표기가 달라도 자동으로 변형해 대조합니다. 소유자 주민(법인)등록번호는 입력하지 않습니다. */
	ownerName: string;
	/** 소유자 주민등록번호 공개 여부. 공개·비공개·비공개(주민번호)·비공개(사용본거지). 기본 비공개(주민번호) */
	privacy?: string;
	/** 자동차 등록내역 표시. 전체 내역 또는 최종 내역. 기본 전체 내역 */
	scope?: string;
	/** 사용본거지 법정동코드. 생략 가능 */
	admdstCd?: string;
	/** 발급받는 본인의 주민등록번호 13자리 또는 뒤 7자리. 로그인에 필요합니다. */
	rrn: string;
	/** 추가정보확인 대상. 부·모·배우자·자녀·등록기준지 중 하나(또는 01~05) */
	add_info: string;
	/** 추가정보확인 대상의 성명. add_info 가 등록기준지가 아닐 때 필수입니다. */
	add_name?: string;
	/** 등록기준지 주소. add_info 가 등록기준지일 때 필수입니다. */
	add_cntr?: string;
	/** 신청 사유. 개인 신분 또는 가족관계 확인(11, 기본)·국내 기관 제출(12)·연말정산(13)·해외 제출(14)·본인 확인 등 기타(15) */
	issue_reason?: string;
}
/** 개인회생·파산 신청 패키지 조회 요청 */
export function requestPkgPersonalRehabilitationCheck(input: RequestPkgPersonalRehabilitationCheckInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetPkgPersonalRehabilitationCheckInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 개인회생·파산 신청 패키지 결과 조회 */
export function getPkgPersonalRehabilitationCheck(input: GetPkgPersonalRehabilitationCheckInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestPkgYearEndTaxCheckInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 조회 연수(1~5). 기본 1 */
	incomeYears?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 조회 연수(1~5). 기본 1 */
	years?: string;
	/** 귀속연도 4자리(최근 5년) */
	year: string;
	/** 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. */
	use_purpose: string;
	/** 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. */
	submit_to: string;
	/** 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. */
	delivery: string;
	/** 주소 공개 여부 Y/N(생략 시 N) */
	address_open_yn?: string;
	/** 주민등록번호 공개 여부 Y/N(생략 시 N) */
	resno_open_yn?: string;
	/** 발급희망수량 1~5(생략 시 1) */
	quantity?: string;
	/** 이메일(미입력 시 회원정보) */
	email?: string;
	/** 팩스번호(팩스 발송 시 필수) */
	fax_no?: string;
	/** 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) */
	format?: string;
	/** 발급 용도 코드. 기본 01(본인확인용) */
	purposeCd?: string;
	/** 제출할 기관명. 기본 공란 */
	submitTarget?: string;
	/** 주민등록 주소지의 시도(예: 서울특별시) */
	sido: string;
	/** 주민등록 주소지의 시군구(예: 구로구) */
	sigungu: string;
	/** Y 이면 과거 주소 변동 이력을 포함한다. 기본 N */
	includeAddressHistory?: string;
	/** Y 이면 세대원 전체를 포함한다. 기본 Y */
	includeHousehold?: string;
}
/** 연말정산·종소세 패키지 조회 요청 */
export function requestPkgYearEndTaxCheck(input: RequestPkgYearEndTaxCheckInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetPkgYearEndTaxCheckInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 연말정산·종소세 패키지 결과 조회 */
export function getPkgYearEndTaxCheck(input: GetPkgYearEndTaxCheckInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestPkgBusinessClosureCheckInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 사업자등록번호 10자리 */
	business_no: string;
	/** 영문 증명 여부 Y/N(기본 N) */
	engl_yn?: string;
	/** 사용용도 코드 2자리. 모르면 99(기타)를 보냅니다. */
	use_purpose: string;
	/** 제출처 코드 2자리. 모르면 99(기타)를 보냅니다. */
	submit_to: string;
	/** 교부방법(06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 을 보냅니다. */
	delivery: string;
	/** 발급희망수량 1~5(생략 시 1) */
	quantity?: string;
	/** 이메일(미입력 시 회원정보) */
	email?: string;
	/** 팩스번호(팩스 발송 시 필수) */
	fax_no?: string;
	/** 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) */
	format?: string;
	/** 조회 연수(1~10). 기본 1 */
	years?: string;
	/** 귀속연도 4자리(최근 5년) */
	year: string;
	/** 과세기간(1=1기, 2=2기, all=연간) */
	period?: string;
	/** 증명 종류(선택·B0006 납세증명서·B0010 해외이주용). 보내지 않으면 B0006 입니다. 해외이주용은 submit_to 를 06 으로 보냅니다. */
	cert_type: string;
	/** 수납기간 시작월 2자리(01~12, 생략 시 01) */
	start_month?: string;
	/** 수납기간 종료월 2자리(01~12, 생략 시 12) */
	end_month?: string;
	/** 세목 코드 2자리(10 종합소득세·41 부가가치세·99 기타) */
	itrf_cd: string;
	/** 발급유형(1 한글·2 영문, 생략 시 1) */
	issuance?: string;
	/** 통합납부번호 */
	unifiedNo: string;
	/** 사업자등록번호 10자리 */
	businessNo: string;
	/** 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 */
	from?: string;
	/** 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 */
	to?: string;
	/** 바인딩이 없을 때 사업자 정보 확인에 동의하면 true */
	agreed?: boolean;
}
/** 폐업 정리 패키지 조회 요청 */
export function requestPkgBusinessClosureCheck(input: RequestPkgBusinessClosureCheckInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetPkgBusinessClosureCheckInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 폐업 정리 패키지 결과 조회 */
export function getPkgBusinessClosureCheck(input: GetPkgBusinessClosureCheckInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForPkgCareerVerification(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForPkgDriverHiringCheck(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForPkgBusinessLoanCheck(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForPkgPersonalRehabilitationCheck(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForPkgYearEndTaxCheck(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForPkgBusinessClosureCheck(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestPkgCareerVerification(input: RequestPkgCareerVerificationInput, options?: ApickOptions): Promise<ApickResponse>;
	getPkgCareerVerification(input: GetPkgCareerVerificationInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestPkgDriverHiringCheck(input: RequestPkgDriverHiringCheckInput, options?: ApickOptions): Promise<ApickResponse>;
	getPkgDriverHiringCheck(input: GetPkgDriverHiringCheckInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestPkgBusinessLoanCheck(input: RequestPkgBusinessLoanCheckInput, options?: ApickOptions): Promise<ApickResponse>;
	getPkgBusinessLoanCheck(input: GetPkgBusinessLoanCheckInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestPkgPersonalRehabilitationCheck(input: RequestPkgPersonalRehabilitationCheckInput, options?: ApickOptions): Promise<ApickResponse>;
	getPkgPersonalRehabilitationCheck(input: GetPkgPersonalRehabilitationCheckInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestPkgYearEndTaxCheck(input: RequestPkgYearEndTaxCheckInput, options?: ApickOptions): Promise<ApickResponse>;
	getPkgYearEndTaxCheck(input: GetPkgYearEndTaxCheckInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestPkgBusinessClosureCheck(input: RequestPkgBusinessClosureCheckInput, options?: ApickOptions): Promise<ApickResponse>;
	getPkgBusinessClosureCheck(input: GetPkgBusinessClosureCheckInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForPkgCareerVerification(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForPkgDriverHiringCheck(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForPkgBusinessLoanCheck(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForPkgPersonalRehabilitationCheck(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForPkgYearEndTaxCheck(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForPkgBusinessClosureCheck(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestPkgCareerVerification;
export default main;
