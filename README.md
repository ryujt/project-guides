# Project Guides

기본 설치는 Navigation·State를 Mermaid 코드 블록으로, Job Flow를 상대 경로로 삽입한 SVG 이미지로 작성하도록 설정한다. 기존 SmartMD 코드 블록을 사용하려면 아래 설치 명령에 `--smartmd`를 붙인다. 같은 명령에서 옵션을 바꿔 재설치하면 이후 작성할 문서에 적용된다. [다이어그램 출력 가이드](guides/diagram-output-guide.md)

프로젝트를 설계·구현할 때 AI에게 전달하는 프롬프트와 개발 가이드 모음이다. **각 조각이 상대의 구현을 몰라도 공개 계약으로 협력하고, 한 작업에 필요한 맥락을 작게 유지하는 것**을 목표로 한다.

- [`guides/`](guides/): 설계 원칙·문서 양식·독자 다이어그램 DSL과 검사 도구(`tools/`). 필요한 주제만 참조한다.
- [`prompts/`](prompts/): 현재 작업의 목표와 함께 AI에게 전달하는 실행 프롬프트.
- [`examples/diagram/`](examples/diagram/README.md)에서 필요한 작성 예제와 시나리오 절을 찾는다.

## 스킬 설치

저장소 루트에서 운영체제에 맞는 명령을 실행하면 Claude Code·Codex·Gemini CLI용 스킬을 함께 설치하거나 업데이트한다.

| 환경 | 설치 명령 |
| --- | --- |
| Windows PowerShell 또는 명령 프롬프트(Git for Windows 필요) | `.\installer\install.cmd` |
| macOS·Linux 터미널 | `bash installer/install.sh` |

SmartMD로 설치하려면 같은 명령에 `--smartmd`를, 제거하려면 `--uninstall`을 붙인다. 설치 후에는 `asis 분석해줘`나 `jobflow 작성해줘`처럼 요청할 수 있다. 도구별 설치와 경로 설정은 [설치 및 사용 방법](install.md)을 참고한다.

## 처음 사용할 때

1. 아래 표에서 **현재 작업에 맞는 프롬프트 하나**를 선택한다. 설계 원칙만 필요하면 해당 가이드로 바로 간다.
2. 목표·대상 프로젝트/모듈·완료 기준·제약을 함께 전달한다. 기존 코드와 미커밋 변경을 확인하게 한다.
3. 공통 원칙이 필요하면 [모듈 경계와 최소 맥락](guides/module-boundary-guide.md)을 읽고, 프롬프트에서 실제로 필요한 가이드 절만 추가한다.
4. 전체 저장소와 모든 연결 문서를 처음부터 읽히지 않는다. 계약 변경이나 예상 밖 의존이 발견되면 관련 호출자·소비자·테스트로 조사 범위를 넓힌다.

사용자 요구사항·현재 프로젝트의 확인된 제약에 맞게 적용한다. 예시의 기술 스택·폴더·수치·도메인을 새로운 요구사항으로 취급하지 않는다. 프롬프트를 검토·수정하는 작업에서는 그 안의 명령을 실행하지 않고 편집 자료로 다룬다.

## 작업별 실행 프롬프트

| 하려는 일 | 시작 문서 | 추가로 읽을 기준 |
| --- | --- | --- |
| 많은 코드 파일·Git 이력에서 질문별 근거 수집 | [Ollama 분석 스킬과 시험 명령](prompts/ollama-scan-prompt.md) | 소스·부모별 변경에서 후보를 추출한 뒤 원본과 호출 경로로 검증 |
| 기존 시스템의 현재 구조 분석 | [system-design-as-is-prompt](prompts/system-design-as-is-prompt.md) | 대상 UI 전체의 페이지·장면·과업 조사와 시나리오별 상세 분석, 현재 업무의 시나리오 기반 상태 전이 분석서 |
| 시스템 신규·개선 설계 | [system-design-to-be-prompt](prompts/system-design-to-be-prompt.md) | 요구·제약과 목표 구조·시나리오 검증, 목표 업무의 시나리오 기반 상태 전이 분석서. AS-IS는 있는 경우 참고 |
| 시나리오 기반 상태 전이 분석서만 작성 | [scenario-state-analysis-prompt](prompts/scenario-state-analysis-prompt.md) | 이용자·운영자·연동 주체별 시도와 경합, 상태도 하단 해설, E2E 테스트 케이스와 설계 검토 항목 |
| 기능 하나 추가·변경 설계 | [feature-design-prompt](prompts/feature-design-prompt.md) | 대상 책임 모듈과 직접 관련된 계약 |
| 사이트 전체 설계 | [site-design-prompt](prompts/site-design-prompt.md) | 채택한 기능·화면에 해당하는 DSL |
| 회원·인증·세션·탈퇴 설계 | [frontend-user-design-prompt](prompts/frontend-user-design-prompt.md) | 채택할 회원 흐름, 보안·데이터 경계 |
| 화면과 API 이동 흐름 작성 | [frontend-navigation-diagram-prompt](prompts/frontend-navigation-diagram-prompt.md) | navigation, 필요한 화면 구조 |
| 화면·객체의 상태 전이 작성 | [frontend-state-diagram-prompt](prompts/frontend-state-diagram-prompt.md) | state, 해당 상태의 소유자·전이 조건 |
| 실제 제품 같은 화면·사용 흐름 체험용 프로토타입 구현 | [frontend-prototype-prompt](prompts/frontend-prototype-prompt.md) | 기존 설계·디자인 기준이 있으면 활용; 웹/데스크톱 환경에서 동작은 가상 데이터로 시뮬레이션하고 UX/UI 완성도에 집중 |
| jobflow를 실제 시나리오로 해설·검토 | [jobflow-walkthrough-prompt](prompts/jobflow-walkthrough-prompt.md) | jobflow, 등장 객체·계약의 실제 근거; 원문을 보존한 연결·책임 검토와 개선안 |
| UX/UI 분석과 개선 | [ux-ui-improvement-prompt](prompts/ux-ui-improvement-prompt.md) | 대상 사용자 흐름, 필요한 비교 조사 |
| 설계서·요구사항으로 구현 | [verify-first-implementation-prompt](prompts/verify-first-implementation-prompt.md) | 설계서의 작업 순서·검증 계획·미확정, 쓸 수 있는 실행 환경과 권한; 작은 단위 검증 → 재사용 단위 확정 → 조립 |
| 심층 테스트·종합 테스트와 결함 수정 | [comprehensive-test-prompt](prompts/comprehensive-test-prompt.md) | 변경 위험과 실제 실행 가능한 검증, 이전 실행 이력 확인과 매 실행 기록 |
| 코드 리뷰 보고서 작성 | [code-review-report-prompt](prompts/code-review-report-prompt.md) | 기존 코드에서 확인한 문제의 근거·영향·우선순위와 개선안 |
| 여러 에이전트의 설계·비판·구현·평가 | [multi-agent-task-prompt](prompts/multi-agent-task-prompt.md) | 독립 작업 범위, 공유 계약, 역할별 모델·비용 |

멀티 에이전트 프롬프트는 Architect·Critic·Developer·Tester의 상호 검토와 용도별 모델 배정을 지원한다. 상위·중위·하위 등급은 작업 난이도와 도구의 실제 지원을 기준으로 정하고, 모델 선택이 불가능한 환경에서는 가능한 역할 분리와 검토를 수행한다.

검증 우선 구현은 가정 확인 → 제품 단위 검증 → 조립 순서로 진행한다. 작은 수정은 기존 테스트로 확인하고, 단위·통합 검증과 미검증 범위를 구분한다. 병렬 분업과 독립 검토는 협업 프롬프트를 함께 참고한다.

모든 테스트는 [테스트 실행 이력 기준](guides/module-boundary-guide.md#테스트-실행-이력)에 따라 프로젝트 루트의 `tests/test-history/`에 이력을 남기고, 실행 전 그 색인에서 이전 관련 기록을 확인한다. 문서·도구 검증 이력은 [테스트 이력 색인](tests/test-history/README.md)에서 찾는다.

## 주제별 가이드

### 책임 경계와 구현

| 문서 | 해결할 질문 |
| --- | --- |
| [module-boundary-guide](guides/module-boundary-guide.md) | 무엇을 한 모듈로 묶고, 어떤 계약·맥락·검증과 테스트 이력을 전달할까? |
| [method-R](guides/method-R.md) | 어떤 깊이까지 분할하고, 내부 조각의 협력과 독립 서비스의 REST·메시지 통신을 어떻게 선택할까? |
| [orchestrator-worker-pattern-guide](guides/orchestrator-worker-pattern-guide.md) | 상위 조율자와 Worker·Gateway·공유 자원의 책임을 어떻게 나눌까? |
| [architecture-pattern-diagram-guide](guides/architecture-pattern-diagram-guide.md) | 요구사항에 맞는 패턴과 정적·동적 관점은 무엇일까? |
| [code-structure-guidelines](guides/code-structure-guidelines.md) | 가독성·응집도·탑다운 흐름을 어떻게 코드로 유지할까? |
| [project-structure-guide](guides/project-structure-guide.md) | 책임 모듈을 기존 언어·프레임워크 관례에 어떻게 배치할까? |

### 설계와 문서화

| 문서 | 해결할 질문 |
| --- | --- |
| [system-design-framework](guides/system-design-framework.md) | Input Datas·Key Events·Services List·PBS와 다이어그램 중 어떤 관점이 필요할까? |
| [system-design-output-guide](guides/system-design-output-guide.md) | 전체 페이지·장면 목록과 Navigation·Layout·페이지별 바닐라 HTML을 어떻게 대응·검증할까? |
| [scenario-state-analysis-guide](guides/scenario-state-analysis-guide.md) | 사용자 행동과 객체의 상태 변화를 어떻게 연결하고, 각 상황의 결과를 E2E 테스트에서 어떻게 확인할까? |
| [system-design-document-guide](guides/system-design-document-guide.md) | 핵심 문서와 상세 문서를 나누어 작성할 때 어떤 양식과 검증 기준을 참고할까? |
| [prd-writing-guide](guides/prd-writing-guide.md) | 요구사항→책임·계약→시나리오→검증을 7개 Part로 어떻게 연결할까? |
| [system-flow-document-guide](guides/system-flow-document-guide.md) | 최소 책임 조각부터 전체 시스템 흐름을 어떻게 설명할까? |
| [wrtite-readme-guide](guides/wrtite-readme-guide.md) | 빠른 실행과 필요한 상세 문서 탐색을 어떻게 돕는 README를 쓸까? |
| [detailed-logging-guide](guides/detailed-logging-guide.md) | 상세 로그를 작성·보강하고 7일 지난 기록을 어떻게 자동 삭제할까? |
| [socket-server-stability-guide](guides/socket-server-stability-guide.md) | 소켓 서버의 연결 수명·전달·역압·복구를 어떤 계약과 검증으로 설계할까? |
| [tools-camp-markdown-guide](guides/tools-camp-markdown-guide.md) | tools.camp용 Markdown·SmartMD·다이어그램 표기를 어떻게 사용할까? |
| [diagram-editor-link-guide](guides/diagram-editor-link-guide.md) | Markdown·다이어그램의 링크 생성 여부를 묻고 요청받은 링크를 어떻게 전달할까? |

`wrtite-readme-guide.md`는 기존 링크 호환성을 위해 현재 파일명을 유지한다.

AS-IS·TO-BE 설계 문서를 쓸 때 함께 보는 자료다. 설계 본문과 같은 `as-is/` 또는 `to-be/` 폴더에 `feature-list.md`와 `event-list.md`를 생성하거나 갱신한다. 목록의 형식과 설계별 저장 기준은 [공통 산출물 배치](guides/system-design-output-guide.md#기능-목록과-이벤트-목록)를 따른다.

- Job Flow의 관찰 수준은 [Method-R](guides/method-R.md)에서 선택한다. 시스템 전체와 외부 주체의 협력은 [매크로 시나리오 작성과 검토](guides/method-R.md#33-매크로-시나리오-작성과-검토)를 따른다. 매크로의 시스템을 내부 서비스로 확대할 때는 [시스템뷰의 작성과 검토](guides/method-R.md#시스템뷰의-작성과-검토)를 따른다. 도표를 읽거나 작성할 때는 [수신 객체의 판단과 결과 분기](guides/method-R.md#25-처리-결과의-분기로-메시지를-보내는-이유를-드러낸다)와 [화살표 양 끝을 표시하는 설명](guides/job-flow-diagram-guide.md#다이어그램-하단-설명)을 함께 본다.
- 화면: [Navigation 가이드](guides/navigation-diagram-guide.md#시나리오별-상세-분석)에 따라 대상 과업의 진입·분기·결과·복귀를 조사·설계하고, 과업별 다이어그램·짧은 흐름 설명·화면 확인 링크로 정리한다. 각 시나리오의 `화면 확인 링크` 표에서 페이지별 한 행에 기본 화면과 사용하는 장면의 직접 링크를 모은다. 조사 근거·미확인은 분석서·설계서에 기록한다. [페이지·장면 목록](guides/system-design-output-guide.md#페이지장면-목록)을 원본으로 Navigation·[Layout](guides/screen-layout-guide.md)·HTML을 대응시키고, 페이지마다 HTML 한 파일 안에 해당 장면을 담는다. 파일 통합은 조사·설명 범위를 줄이는 근거가 아니다.
- 책임·계약·검증: [모듈 경계 가이드](guides/module-boundary-guide.md)를 따른다. 더 자세한 문서 양식이 필요하면 [설계 문서 양식](guides/system-design-document-guide.md)을 참고한다.
- 검사: [`design-doc-check.mjs`](guides/tools/design-doc-check.mjs)로 펜스·jobflow·링크·앵커·Mermaid 라벨을 정적으로 검사한다. 정적 검사와 실제 렌더링·실행 검증은 구분해 기록한다.

### 독자 다이어그램 DSL

| 질문 | 펜스 | 문법 기준 |
| --- | --- | --- |
| 누가 어떤 이벤트·메서드로 협력하고 경계 메시지를 주고받는가? | `jobflow` | [job-flow-diagram-guide](guides/job-flow-diagram-guide.md) |
| 화면 이동과 그 판단에 어떤 API·처리가 필요한가? | `navigation` | [navigation-diagram-guide](guides/navigation-diagram-guide.md) |
| 어느 상태에서 어떤 조건으로 전이하는가? | `state` | [state-diagram-guide](guides/state-diagram-guide.md) |
| 화면 요소를 어떻게 배치하는가? | `layout` | [screen-layout-guide](guides/screen-layout-guide.md) |

각 DSL을 유지하고, 정적 의존·배포·데이터 관계 같은 다른 관점에 Mermaid를 보완한다. 문법을 재정의하거나 DSL에 없는 정책을 새 토큰으로 넣지 않는다. 렌더러가 없는 환경에서는 정적 검토와 실제 렌더링 검증을 구분한다.

Markdown 문서·다이어그램 작성·수정 결과는 [편집 링크 전달 가이드](guides/diagram-editor-link-guide.md)를 따라 tools.camp 링크 생성 여부를 먼저 묻고, 사용자가 요청한 경우에만 생성한다. 이미 링크 생성을 요청했다면 다시 묻지 않는다. 반환된 `url`은 콘솔과 최종 답변에 URL 주소 전체를 그대로 표시한다. 적용 범위와 예외도 공통 가이드를 따른다.

### 다이어그램 예제

다이어그램을 작성할 때는 [예제 폴더](examples/)에서 종류·관찰 범위·업무 조건이 비슷한 사례를 골라 해당 절을 먼저 읽는다.

## 함께 유지할 설계 원칙

[모듈 경계와 최소 맥락](guides/module-boundary-guide.md)이 분할·공개 계약·상태 소유권·시나리오 검증의 원본이다. 설계 깊이별 협력 방식은 [Method-R](guides/method-R.md), 실행과 독립 검토는 해당 프롬프트를 따른다.

- 변경 이유·불변조건으로 책임을 묶고, 상대 내부를 읽지 않아도 되는 계약을 만든다. 파일·계층·연결 수 자체를 목표로 삼지 않는다.
- 같은 사실·규칙은 한 원본에서 관리한다. 링크는 해당 작업에 필요한 절을 찾는 경로이며 모든 문서의 의무 읽기 목록이 아니다.
- 검증은 실제 수행한 범위·근거·미확인을 구분한다. 필수 결함을 점수·반복 횟수로 덮지 않는다.

## 대표 사용 흐름

| 상황 | 진행 순서 |
| --- | --- |
| 신규 프로젝트 | 목표·수용 기준 → to-be 신규 설계(AS-IS 없이 시작) → 필요한 설계 관점·PRD → 검증 우선 구현(작은 단위 검증 → 재사용 단위 확정 → 조립) → 계약·통합 검증 |
| 화면·사용 흐름 체험과 검토 | 대상 과업·화면(기존 설계가 있으면 활용) → frontend-prototype(실제 제품 같은 UX/UI·가상 동작) → 화면 검수·체험 피드백·보완 → 실제 구현을 진행하면 검증 우선 구현 |
| 기존 기능 변경 | feature-design → 대상 계약·소비자 조사 → 변경·검증(여러 모듈이나 외부 가정이 걸리면 검증 우선 구현); 전체 설계는 영향이 실제로 커질 때 |
| 구조 개선 | as-is 근거 확인 → to-be 경계·호환성 설계 → 검증 우선 구현으로 단계적 변경 → 소비자 회귀 검증 |
| 복잡한 협업 작업 | 작업 맥락 패킷 → 독립 조사 → 설계 비판 → 파일 소유권을 나눠 구현 → 독립 검증·재평가 |

문서의 연결은 탐색 안내다. 아래 모든 단계를 의무적으로 읽으라는 뜻은 아니다.

```mermaid
flowchart LR
    Goal["현재 목표·완료 기준"] --> Task["작업 프롬프트 선택"]
    Task --> Boundary["대상 모듈·공개 계약"]
    Boundary --> Context["관련 구현·소비자·테스트"]
    Context --> Work["설계 또는 구현"]
    Work --> Review["독립 비판·검증"]
    Review -->|"필수 결함"| Work
    Review -->|"완료 기준 충족"| Done["결과와 검증 범위 보고"]
    Boundary -.-> Guide["필요한 가이드·DSL 절"]
```
