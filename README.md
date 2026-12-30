# ledger (LEDGER PRINT)

월간 달력에 날짜별 지출을 적고, 감열 프린터(영수증지·라벨지)용 가계부 영수증 PNG를 만드는 웹앱.
배포: GitHub Pages (`main` / root) → https://sasa-sy.github.io/ledger/

## 기능
- CALENDAR: 월간 달력(월요일 시작), 날짜를 눌러 그날 내역(품목·금액·분류) 입력
- 출력: DAY / WEEK / MONTH 영수증. 미리보기 위 톱니바퀴에서 용지·DPI 설정
- SETTINGS: 출력 설정, 분류 편집, 백업
- 데이터는 기기 브라우저(localStorage `ledger.v1`)에만 저장
- LEDGER(새 가계부, https://ledger-41d77.firebaseapp.com/)의 '영수증으로 출력'으로 넘어온 내역을 고치고 출력. 이 탭에서만 쓰고 기기의 기록과 섞지 않음
- 처음 열 때 RECEIPTS 앱(`receipts.v1`)에 적어 둔 가계부를 자동으로 가져옴

## 파일 구조
```
index.html            화면 뼈대
css/style.css         꾸밈
js/app.js             시작점 · 탭 등록 (MODULES 목록)
js/store.js           저장 데이터
js/util.js            공용 도구
js/engine.js          영수증 그리기 엔진 (RECEIPTS와 같은 코드)
js/ui.js              공용 화면 부품 (분할 버튼, 출력 설정, 미리보기, 저장)
js/modules/ledger.js    달력 · 가계부 영수증
js/modules/settings.js  설정
sw.js                 오프라인 캐시 (파일 추가 시 목록과 버전 갱신)
```

글꼴: Departure Mono, Galmuri11 (jsDelivr CDN)
