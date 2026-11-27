# HANDOFF

## 완료된 것
- 1단계: 입정 → 심문 5문항 → 판결문(HTML) 2D 핵심 흐름
- 2단계: GitHub Pages 배포 (휴대폰에서 동작 확인)

## 안 된 것
- 3단계 기록 저장·보관함·아낀 금액, 4단계 시급 환산, 5단계 이미지 저장, 6~7단계 3D, 8단계 다듬기

## 알려진 버그
- 사건번호 순번이 새로고침하면 1로 돌아감 (3단계에서 저장소 연결 시 해결)
- 1단계 확인 때 판결 조합 6개 중 일부가 기대 결과와 약간 달랐다는 보고가 있음(자세한 내용 미확인)

## 다음 첫 작업 3개
1. 3단계: `js/storage.js`로 localStorage(`salmal.v1`) 저장, 사건번호 순번 유지
2. 3단계: 기록 보관함 화면과 기각 금액 합계
3. 4단계: 시급 입력과 "알바 N시간 분량" 표시

## 실행·배포 방법
- 로컬: 프로젝트 폴더에서 `python -m http.server 8000` → http://localhost:8000
- 배포: `main` 푸시 → GitHub Pages(main / root)
- 주소: https://carrotbyroot77.github.io/Artificial-intelligence-programming_project_type2/
