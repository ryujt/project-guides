# Windows 설치 프로그램 검증

2026-11-30 10:21~10:23 KST, 기준 커밋 `dddbec2`에 Windows 진입점과 설치 안내를 추가한 작업 트리를 검증했다. [이전 설치 검증](20261122-macro-jobflow.md)의 기본·SmartMD 전환과 임시 설치 경로를 재사용했다. 설치와 제거는 모두 임시 경로에서 실행했다.

| 실행 | 환경과 명령 | 결과 |
| --- | --- | --- |
| 설치 회귀 1 | macOS, Node.js 26, `node --test installer/*.test.mjs` | 기존 설치·업데이트·제거 11건 통과. Windows 전용 1건 건너뜀. |
| 공유 디렉터리 재검토 | Gemini 스킬 디렉터리를 Codex 디렉터리의 링크로 구성하고 통합 설치 | 독립 검토에서 공유 사본이 중복 정리 중 삭제되는 경우를 재현했다. 같은 디렉터리인 경우 정리를 생략하고 회귀 테스트를 추가했다. |
| 설치 회귀 2 | 같은 환경과 명령으로 수정 후 재실행 | 12건 통과, 실패 0건. 독립 검토자가 공유 경로 관련 2건도 재실행해 통과를 확인했다. Windows 전용 1건은 건너뛰었다. |
| Windows 체크아웃 | 임시 저장소에 `core.autocrlf=true`를 설정하고 `git checkout-index --all --prefix=<빈 폴더>/`로 파일을 내보낸 뒤 Bash로 `--smartmd`, `--install`, `-u` 실행 | 첫 시도는 Git 옵션 오기, 두 번째는 기존 파일을 사용해 줄 끝 변환을 확인하지 못했다. 빈 폴더에서 셸 파일 LF, 배치 파일과 원본 Markdown CRLF, 세 도구의 출력 형식 전환·제거를 확인했다. |
| 문서·구문 | `node guides/tools/design-doc-check.mjs --strict`로 README, 설치 안내, 이력 문서와 색인을 검사하고 셸 파일에 `sh -n` 실행 | 문서 4개 오류·경고 0건. 셸 구문 검사 통과. |

Windows에서의 다음 확인 명령은 `node --test installer/windows.test.mjs`다. Git for Windows를 설치한 환경에서 배치 파일의 오류 전달, 한글·공백이 있는 설치 경로, 훅 등록, 기본 경로의 중복 설치 방지와 제거를 검사한다.
