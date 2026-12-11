# 설치 및 사용 방법

기본 설치는 Navigation·State를 Mermaid 코드 블록으로, Job Flow를 상대 경로로 삽입한 SVG 이미지로 작성하도록 설정한다. 기존 SmartMD 코드 블록을 사용하려면 운영체제별 설치 명령에 `--smartmd`를 붙인다. 같은 명령에서 옵션을 바꿔 재설치하면 이후 작성할 문서에 적용된다. [다이어그램 출력 가이드](guides/diagram-output-guide.md)

이 저장소의 `guides/`·`prompts/` 문서와 `examples/` 예제를 개인 스킬과 함께 설치한다. `installer/install.sh`는 Claude Code·Codex·Gemini CLI를 한 번에 설치한다. 각각 설치하려면 `installer/claude.sh`·`installer/codex.sh`·`installer/gemini.sh`를 사용한다. 기본 설치 경로는 Claude Code가 `~/.claude/skills`, Codex가 `~/.agents/skills`, Gemini CLI가 `~/.gemini/skills`다. Codex·Gemini CLI용 스킬은 공통 생성기 `installer/agent-skills.sh`가 같은 내용으로 만든다.

## 1. 설치

### 방법 A — Claude Code·Codex·Gemini CLI 통합 설치

Windows에서는 [Git for Windows](https://gitforwindows.org/)를 설치한 뒤 저장소 루트의 PowerShell 또는 명령 프롬프트에서 실행한다.

```powershell
.\installer\install.cmd
```

SmartMD로 업데이트할 때는 `.\installer\install.cmd --smartmd`, 모두 제거할 때는 `.\installer\install.cmd --uninstall`을 실행한다. Git Bash를 사용자 지정 위치에 설치해 찾지 못하면 `CLAUDE_CODE_GIT_BASH_PATH`에 해당 `bin\bash.exe`의 전체 경로를 지정한다. 개별 도구만 설치하려면 Git Bash에서 아래 도구별 Bash 명령을 실행한다.

macOS·Linux 터미널이나 Git Bash에서는 저장소 루트에서 다음을 실행한다.

```bash
bash installer/install.sh
```

`--install`을 지정해도 같은 방식으로 설치·업데이트한다. Claude Code, Codex, Gemini CLI 순서로 설치하며, 각 설치 프로그램의 스킬·훅 설정을 그대로 적용한다. `CLAUDE_SKILLS_DIR`·`CLAUDE_SETTINGS_FILE`·`CODEX_SKILLS_DIR`·`GEMINI_SKILLS_DIR` 환경변수도 각 프로그램에 그대로 전달한다. 기본 경로로 Codex를 설치했다면 Gemini CLI가 그 사본을 함께 쓰므로 Gemini CLI 단계는 중복 설치를 건너뛴다([방법 E](#방법-e--gemini-cli용-설치) 참고).

한쪽 실행이 실패하면 비정상 종료하고 이후 단계는 실행하지 않는다. 앞서 적용한 설치는 되돌리지 않으므로 원인을 해결한 뒤 같은 명령으로 다시 실행한다.

### 방법 B — Claude Code에서

문서가 있는 저장소를 Claude Code로 연 뒤 입력한다.

```
/install-guides
```

### 방법 C — 터미널에서 Claude Code용 설치

```bash
bash installer/claude.sh
```

> 설치 위치를 바꾸려면 `CLAUDE_SKILLS_DIR=/원하는/경로 bash installer/claude.sh` 로 실행한다. 훅을 등록할 설정 파일은 `CLAUDE_SETTINGS_FILE`로 바꿀 수 있다(기본값 `~/.claude/settings.json`).

설치가 끝나면 **새 Claude Code 세션부터** 스킬이 인식된다.

`claude.sh`는 스킬을 설치하고, 슬래시 명령 없는 일반 요청에서도 스킬이 선택되게 두 가지를 설정한다. 통합 설치에서도 같은 설정을 적용한다.

1. 각 스킬 `SKILL.md`의 설명(description)에 `asis`·`tobe`·`jobflow`·`layout` 같은 트리거 키워드와 표기 변형을 넣어 Claude Code의 스킬 자동 매칭에 걸리게 한다.
2. `UserPromptSubmit` 훅 `project-guides/hooks/skill-trigger.sh`를 설치 경로에 두고 설정 파일의 `hooks`에 등록한다. 훅은 요청 문장에서 `hooks/skill-keywords.tsv`의 키워드를 단어 경계로 찾아(`basis`·`October` 같은 부분 문자열은 제외) 일치한 스킬·가이드 목록과 적용 규칙을 Claude에게 컨텍스트로 전달한다. 요청을 차단하거나 바꾸지 않으며, `/`로 시작하는 요청에는 개입하지 않는다.

설정 파일 병합에는 `node` 또는 `python3`가 필요하다. 둘 다 없으면 스킬만 설치하고 `hooks`에 직접 추가할 JSON 조각을 출력한다. 기존 설정은 `settings.json.bak-project-guides`로 백업하며, 다른 훅과 키는 그대로 둔다.

### 방법 D — Codex용 설치

```bash
bash installer/codex.sh
```

Codex 전용 설치 프로그램이다. 기본 경로는 Codex가 프로젝트와 무관하게 탐색하는 개인 스킬 폴더 `~/.agents/skills`다. 다른 위치를 쓰려면 Codex가 탐색하는 폴더를 `CODEX_SKILLS_DIR`로 지정한다. 예를 들어 프로젝트 범위로 설치할 때는 해당 프로젝트 루트에서 `CODEX_SKILLS_DIR=.agents/skills bash <설치 프로그램 경로>/codex.sh`로 실행한다. `CLAUDE_SKILLS_DIR`는 Codex 설치에 영향을 주지 않는다.

모든 설치 스킬의 `agents/openai.yaml`에 `policy.allow_implicit_invocation: true`를 설정한다. `SKILL.md`의 설명에 핵심 단어·표기 변형과 적용 상황을 넣어, `$스킬명`을 쓰지 않은 일반 요청에서도 관련 스킬을 선택할 수 있게 한다. 이 방식과 탐색 경로는 [공식 Codex 스킬 문서](https://learn.chatgpt.com/docs/build-skills)를 따른다.

자동 선택은 단어를 감지하는 강제 실행 훅이 아니라 **스킬 설명과 요청 의도를 바탕으로 한 모델의 판단**이다. 단어가 인용·파일명·변수명에만 등장하면 작업을 확대하지 않으며, 프롬프트 문서 자체의 수정 요청은 편집으로 처리한다. 스킬이 보이지 않으면 Codex를 재시작한다. 확실히 지정하려면 `$system-design-to-be`처럼 명시한다.

### 방법 E — Gemini CLI용 설치

```bash
bash installer/gemini.sh
```

Gemini CLI 전용 설치 프로그램이다. 기본 경로는 Gemini CLI의 개인 스킬 폴더 `~/.gemini/skills`이며, 다른 위치는 `GEMINI_SKILLS_DIR`로 지정한다. 생성하는 `SKILL.md`는 Codex용과 같고, Codex 전용 메타데이터 `agents/openai.yaml`만 만들지 않는다. Gemini CLI는 `SKILL.md`의 이름·설명을 보고 요청에 맞는 스킬을 활성화하므로 일반 문장으로 요청하거나 `system-design-to-be 스킬로 설계해줘`처럼 이름을 명시한다. 탐색 경로와 우선순위는 [공식 Gemini CLI 스킬 문서](https://geminicli.com/docs/cli/skills/)를 따른다.

Gemini CLI는 `~/.gemini/skills`와 함께 별칭 경로 `~/.agents/skills`(Codex 기본 경로)도 탐색한다. 같은 이름의 스킬이 두 곳에 있으면 별칭 쪽을 쓰고 세션마다 충돌 경고를 띄운다. 그래서 설치 위치가 기본값 `~/.gemini/skills`이고 `~/.agents/skills`에 이 묶음이 이미 설치되어 있으면 `gemini.sh`는 설치를 건너뛰고, 이전에 `~/.gemini/skills`에 설치한 사본이 있으면 제거한다. 이때 Gemini CLI는 `~/.agents/skills` 사본을 그대로 사용하므로, 그 사본은 `CODEX_SKILLS_DIR` 없이 `codex.sh`를 실행해 갱신한다. `CODEX_SKILLS_DIR`로 Codex를 다른 위치에 설치하면서 예전 기본 경로 설치를 남겨 두면 Gemini CLI는 그 옛 사본을 계속 쓰므로, 기본 경로 설치를 `codex.sh --uninstall`로 제거한 뒤 `gemini.sh`를 실행한다. 나중에 Codex 설치를 제거했다면 `gemini.sh`를 다시 실행한다. 반대로 Gemini CLI 설치 뒤 `codex.sh`만 실행했다면 `gemini.sh`를 한 번 더 실행해 중복을 정리한다. `GEMINI_SKILLS_DIR`를 기본값이 아닌 경로로 지정하면 이 확인 없이 그 경로에 설치한다.

스킬이 보이지 않으면 Gemini CLI를 재시작하거나 `/skills reload`를 실행하고 `/skills list`로 확인한다.

## 2. 설치되는 스킬

### 실행 프롬프트 (어느 프로젝트에서나 사용)

아래 명령은 Claude Code 표기다. Codex·Gemini CLI에는 같은 이름으로 설치된다. Codex에서는 `/system-design-as-is` 대신 `$system-design-as-is`처럼 호출하고, Gemini CLI에서는 스킬 이름을 문장에 적거나 일반 문장으로 요청한다.

| 명령 | 하는 일 |
|---|---|
| `/ollama-scan` | [Ollama 연결 설정과 시험 명령](prompts/ollama-scan-prompt.md)에 따라 소스·Git 이력에서 질문별 근거를 추출 |
| `/system-design-as-is` | 기존 코드베이스를 분석해 AS-IS 설계 분석 문서 생성 |
| `/system-design-to-be` | 요구·제약으로 신규·개선 TO-BE 설계 문서 생성(AS-IS 없이 시작 가능) |
| `/scenario-state-analysis` | 참여자별 시도·외부 사건·상태 변화와 E2E 판정 기준 작성. 검증 범위가 넓으면 색인에서 업무별·복합 사례를 연결. AS-IS·TO-BE 설계에도 포함 |
| `/feature-design` | 특정 요구사항 하나를 영향 범위로 한정한 기능 설계 문서 생성 |
| `/frontend-user-design` | 회원가입·로그인·세션·탈퇴 등 회원제 프론트엔드 설계 |
| `/frontend-navigation-diagram` | 화면·API 흐름 navigation 다이어그램 작성 |
| `/frontend-state-diagram` | 상태 전이 state 다이어그램 작성 |
| `/frontend-prototype` | UX/UI 완성도에 집중해 실제 제품 같은 웹/데스크톱 화면을 구현하고, 백엔드 없이 가상 동작으로 사용 흐름을 체험하는 프로토타입 구현 |
| `/jobflow-walkthrough` | jobflow를 객체·계약·대표 시나리오와 연결해 해설 |
| `/multi-agent-task` | 여러 전문 에이전트(Architect·Critic·Developer·Tester) 협업 작업 |
| `/ux-ui-improvement` | 리서치·벤치마킹 기반 UX/UI 개선 설계 |
| `/verify-first-implementation` | 설계서·요구사항 구현(작은 단위·설계 가정 검증 → 재사용 단위 확정 → 조립) |
| `/comprehensive-test` | “심층 테스트”, “종합 테스트” 요청 시 위험에 맞는 검증·진단·결함 수정 |
| `/code-review-report` | 기존 코드의 동작과 구조를 분석해 문제별 근거·우선순위·개선안을 담은 보고서 작성 |
| `/site-design` | 사이트 전체 설계 문서 생성 |

### 가이드 인덱스

| 명령 | 하는 일 |
|---|---|
| `/project-guides` | README 트리거 표 기준으로 상황에 맞는 가이드 선택·적용 |
| `/project-guides state-diagram` | 이름이 일치하는 가이드(예: state-diagram-guide)를 읽고 적용 |
| `/project-guides detailed-logging` | 상세 로깅 작성·보강·보존 가이드 적용 |
| `/project-guides socket-server-stability` | 소켓 서버 안정성 계약·결함 주입·장시간 검증 가이드 적용 |

설치 경로의 `project-guides/`에 `guides/`·`prompts/`·`examples/`·`README.md` 전체 사본이 함께 설치되며, 각 프롬프트 스킬은 이 사본을 참조한다. Codex·Gemini CLI 설치에는 `install.md`도 포함하며, 각 설치 프로그램이 생성하는 스킬의 문서·예제 링크는 스킬 폴더 기준 상대 경로로 유지한다. 가이드 문서(method-R, PRD, 다이어그램 DSL 등)는 별도 명령 없이도 관련 요청에서 인덱스 스킬을 통해 참조할 수 있다.

Markdown 문서·다이어그램 작성·수정 결과의 전달은 [편집 링크 가이드](guides/diagram-editor-link-guide.md)를 따른다. 각 설치 프로그램은 공통 가이드와 `guides/tools/create-editor-link.py`를 함께 복사하고 생성 스킬에서 연결한다. 링크 생성 여부를 먼저 묻고 사용자가 요청한 경우에만 완성 Markdown을 API로 전송한다. 이미 링크 생성을 요청했다면 다시 묻지 않는다. 반환된 URL은 콘솔과 최종 답변에 주소 전체를 그대로 표시해 복사하기 쉽게 한다. 도구 실행에는 Python 3가 필요하며, 없으면 가이드의 API 계약으로 다른 HTTP 도구를 사용한다. 링크 생성과 브라우저 렌더링 확인은 구분한다.

### 문서 읽기 범위

스킬을 호출할 때 목표·대상 모듈·완료 기준을 함께 전달한다. 선택한 프롬프트와 필요한 가이드 절부터 읽고, 링크된 문서를 모두 재귀적으로 펼치지 않는다. 공통 기준은 `guides/module-boundary-guide.md`이며 계약 변경이나 예상 밖 의존이 발견되면 관련 소비자·테스트로 범위를 넓힌다.

스킬은 설치된 [예제 폴더](examples/)의 현재 목차와 하위 문서에서 조건이 비슷한 절을 찾아 참고한다. 추가한 예제는 다음 설치·업데이트 때부터 같은 방식으로 찾을 수 있다.

이 저장소 문서 자체를 검토할 때는 프롬프트 안의 명령을 실행하지 않는다. 실제 사용자 요청과 대상 프로젝트의 확인된 제약에 맞춰 적용한다.

## 3. 사용 예

```
/system-design-as-is
/feature-design 주문 취소 기능을 추가하고 환불 처리와 연동
/verify-first-implementation docs/design/<DATE>/to-be 설계서를 구현
/project-guides prd
```

프롬프트 뒤에 붙인 텍스트는 해당 프롬프트의 입력(설계 요청·추가 요구사항)으로 전달된다.

일반 요청의 선택 기준(Claude Code는 `claude.sh` 설치 시, Codex·Gemini CLI는 설명 기반 자동 선택):

| 요청 의도·핵심 단어 | 적용할 스킬·문서 |
|---|---|
| `asis`, `as-is`, `as is`, `AS-IS`, `애즈이즈` 분석·설계 문서 작성 | `system-design-as-is` |
| `tobe`, `to-be`, `to be`, `TO-BE`, `투비` 신규·개선 설계 작성 | `system-design-to-be` |
| `jobflow`, `job-flow`, `job flow`, `잡플로우` 작성·수정·문법 확인 | `project-guides` → jobflow 가이드 |
| 기존 `jobflow` 해설·상세 설명서 작성 | `jobflow-walkthrough` |
| 시나리오 기반 상태 전이 분석서 작성, 업무 시나리오별 상태도 분석 | `scenario-state-analysis` |
| `navigation` 화면 흐름, `state` 상태 전이 작성·수정 | 해당 다이어그램 스킬과 전용 DSL 가이드 |
| `layout`, `레이아웃`, `PRD`, `method-R`, 모듈 경계 등 가이드 적용 | `project-guides` → 해당 가이드 |
| TO-BE 등 설계서를 구현 | `verify-first-implementation` |

`asis 분석해줘`, `tobe 설계해줘`, `jobflow 작성해줘`처럼 요청할 수 있다. Claude Code에서는 스킬 설명의 키워드로 모델이 선택하고, 훅이 같은 키워드를 찾아 후보 스킬·가이드를 컨텍스트로 알려 준다. 최종 선택은 모델이 요청 의도로 판단한다. 여러 키워드가 있으면 현재 요청 동작과 범위에 필요한 문서만 조합한다. 일반 코드의 state 변수나 CSS layout 수정은 전용 DSL 작성 요청과 구분한다. 세부 문법·설계 규칙은 [README의 문서 안내](README.md#독자-다이어그램-dsl)에서 연결한 원본 가이드를 따른다.

## 4. 업데이트

가이드·프롬프트·예제를 수정한 뒤 다시 설치하면 된다. 인덱스와 현재 프롬프트 이름의 스킬 디렉터리를 교체하므로 설치 사본에서 직접 수정한 내용도 덮어쓴다. `examples/`의 추가·수정·삭제도 설치 사본에 반영된다. 원본 수정은 이 저장소에서 관리한다.

상세 로깅 문서는 `guides/detailed-logging-guide.md`로 이동했다. 이전 설치 매니페스트에 등록된 `/detailed-logging` 스킬은 업데이트 시 제거하며, 이후 `/project-guides detailed-logging`으로 가이드를 사용한다. 테스트·멀티 에이전트 프롬프트도 이 가이드를 직접 참조한다.

모두 업데이트하려면 다음을 실행한다.

```bash
bash installer/install.sh
```

Claude Code만 업데이트하려면 다음을 실행한다.

```
/install-guides        # 또는 bash installer/claude.sh
```

Codex만 업데이트하려면 `bash installer/codex.sh`, Gemini CLI만 업데이트하려면 `bash installer/gemini.sh`를 다시 실행한다. 사용자 지정 설치 경로나 설정 파일을 썼으면 설치 때와 같은 환경변수 값을 지정한다.

## 5. 제거

모두 제거하려면 다음을 실행한다. `-u`도 같은 동작이다.

```bash
bash installer/install.sh --uninstall
```

Claude Code용 제거:

```
/install-guides uninstall        # 또는 bash installer/claude.sh --uninstall
```

`claude.sh --uninstall`은 스킬과 함께 설정 파일의 `UserPromptSubmit` 훅 등록도 제거한다. 설정 파일에서 이 묶음의 항목만 지우고 다른 훅은 보존한다.

Codex용 제거:

```bash
bash installer/codex.sh --uninstall
```

Gemini CLI용 제거:

```bash
bash installer/gemini.sh --uninstall
```

`gemini.sh --uninstall`은 `GEMINI_SKILLS_DIR`(기본 `~/.gemini/skills`)의 사본만 제거한다. Gemini CLI가 함께 쓰던 `~/.agents/skills` 사본은 Codex 설치이므로 `codex.sh --uninstall`로 제거한다.

제거 스크립트는 해당 설치 경로의 `project-guides/.installed-skills` 매니페스트에 적힌 스킬과 현재 `prompts/`에서 계산한 스킬 이름의 디렉터리, `project-guides` 인덱스를 제거한다. 이름이 같은 다른 스킬과 설치 위치를 공유하지 않는다. 사용자 지정 경로를 썼으면 설치 때와 같은 환경변수 값을 사용한다. 삭제 동작은 각 설치 프로그램이 기준이며, 문서만 검토하는 작업에서 설치·제거를 실행하지 않는다.

## 6. 설치 프로그램 검증

자동·수동 검증과 재실행은 [테스트 실행 이력 기준](guides/module-boundary-guide.md#테스트-실행-이력)에 따라 이전 관련 이력을 확인하고 결과와 다음 확인 사항을 남긴다.

Windows에서는 PowerShell 또는 명령 프롬프트에서 다음 명령으로 Windows 진입점과 임시 경로의 설치·갱신·제거를 검사한다.

```powershell
node --test installer/windows.test.mjs
```

macOS·Linux에서는 다음 명령으로 셸 설치기를 검사한다.

```bash
node --test installer/*.test.mjs
```

임시 `HOME`·`CODEX_SKILLS_DIR`·`GEMINI_SKILLS_DIR`·`CLAUDE_SKILLS_DIR`·`CLAUDE_SETTINGS_FILE`에서 통합 설치·업데이트·제거와 실패 전달을 검사한다. Codex·Gemini CLI 개별 설치의 다른 스킬과 Claude 설치 보존, Gemini CLI가 `~/.agents/skills` 사본이 있을 때 중복 설치를 건너뛰는지, 상대 링크와 자동 선택 메타데이터도 확인한다. 예제 원문 복사, 추가·수정·삭제 반영, 원본 없이 설치 사본을 옮긴 뒤 인덱스·시나리오 링크가 이어지는지도 확인한다. 사용자 홈에는 설치하지 않는다. 이 검사는 실제 대화에서 자동 선택되거나 필요한 절만 읽는지 확인하는 실험 및 다이어그램 렌더링 검증과 구분한다.

`claude.sh`는 임시 경로를 환경변수로 주어 수동으로 검증한다. 설치 후 훅에 가짜 이벤트를 넣어 매칭 결과를 확인하고, 제거 후 설정 파일에 다른 키만 남는지 본다.

```bash
T=$(mktemp -d)
echo '{"model":"opus"}' > "$T/settings.json"
CLAUDE_SKILLS_DIR="$T/skills" CLAUDE_SETTINGS_FILE="$T/settings.json" bash installer/claude.sh
printf '%s' '{"prompt":"주문 모듈 asis 분석하고 jobflow 그려줘"}' | "$T/skills/project-guides/hooks/skill-trigger.sh"
CLAUDE_SKILLS_DIR="$T/skills" CLAUDE_SETTINGS_FILE="$T/settings.json" bash installer/claude.sh --uninstall
cat "$T/settings.json"
```

이 검사는 훅 스크립트의 출력까지 확인한다. 실제 Claude Code 세션이 그 컨텍스트로 스킬을 호출하는지는 새 세션에서 일반 문장으로 요청해 확인한다.
