@AGENTS.md

# Claude 전용

- 프로젝트 규칙의 본문은 위 `AGENTS.md`다(Codex 등 다른 에이전트도 같이 읽는다). 여기에는 Claude Code에만 해당하는 것만 둔다.
- devkit 플러그인(`dbdlf-kit` 마켓플레이스)이 켜져 있으면 훅이 강제 푸시·`reset --hard`·`clean -f`, 병합된 PR 브랜치로의 푸시, 비밀값 커밋을 막고,
  커밋할 때 `.claude/checks.json` 중 바뀐 파일에 해당하는 검사를 돌린다. 훅이 막으면 우회하지 말고 이유를 사용자에게 알린다.
- 검증 명령을 한꺼번에 돌릴 때는 `verify` 에이전트, PR을 열기 전 리뷰는 `code-reviewer` 에이전트를 쓴다.
- 커밋·PR 문구는 `/devkit:commit-ko`, `/devkit:pr-ko`, README는 `/devkit:readme-ko` 형식을 따른다.
