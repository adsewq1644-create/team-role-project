# 팀플 성향 분석 및 역할 추천 웹페이지

## 실행 방법
1. `index.html`을 브라우저로 열면 `main/index.html`로 이동합니다.
2. 메인 화면에서 팀원 수를 입력합니다.
3. `quiz/index.html`에서 팀원 이름을 입력하고 12개 질문에 답합니다.
4. `result/index.html`에서 개인 결과를 확인합니다.
5. 팀원 검사가 끝나면 `team-balance/index.html`에서 팀 밸런스를 확인합니다.

## 폴더 구조
```text
team-role-website/
├── index.html
├── main/
│   └── index.html
├── about/
│   └── index.html
├── quiz/
│   └── index.html
├── result/
│   └── index.html
├── team-balance/
│   └── index.html
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── app.js
    ├── images/
    │   ├── image-01.jpg
    │   ├── image-02.jpg
    │   └── ... image-12.jpg
    └── video/
        └── group-project-video.mp4
```

## 작업 방식 안내
브랜치를 따로 만들지 않고 `main` 브랜치에서 바로 작업할 때는 충돌을 줄이기 위해 각자 맡은 페이지 이름으로 폴더를 나눠 작업합니다.

예시:
- 메인 담당: `main/index.html`
- 소개 담당: `about/index.html`
- 검사 담당: `quiz/index.html`
- 결과 담당: `result/index.html`
- 팀 밸런스 담당: `team-balance/index.html`
- 공통 CSS/JS 담당: `assets/css/style.css`, `assets/js/app.js`

## Git Bash 업로드 예시
```bash
git status
git add .
git commit -m "팀플 성향 분석 페이지 구조 정리 및 기능 연결"
git push origin main
```
