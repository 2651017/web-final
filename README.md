# 영화 OST·테마곡 아카이브
- 한 줄 소개 : 상영 중 영화 탐색·찜 기능과 어제 박스오피스, 영화별 OST·테마곡 검색·미리듣기 및 문화예술공연 검색을 제공하는 웹 아카이브
- 만든 사람 : 2651017
- 사이트 주소 : https://2651017.github.io/web-final/
- 저장소 주소 : https://github.com/2651017/web-final
- Velog 글 : https://velog.io/@2651017/...
- 키 관리 : 키는 keys.js에 적어 저장소에 함께 올립니다(공개). 브라우저가 부르는 키는 어떻게 해도 배포 사이트에서 보이므로 무료 교육용 키만 씁니다.

## 페이지
| 페이지 | 파일 | 보여 주는 것 |
|---|---|---|
| 보드 | index.html, board.js, board.css | 상영 중/검색 영화 카드, 정렬, 찜(final-liked), 상세 이동 |
| 박스오피스 | boxoffice.html, boxoffice.js, boxoffice.css | KOBIS 일별 박스오피스 순위 및 TMDB 영화 포스터 매칭 |
| 상세 | detail.html, detail.js, detail.css | 영화 상세 정보, 찜 토글, OST·테마곡 페이지 이동 |
| 플러스원 | pages/2651017/ | 영화 OST 검색·미리듣기, 문화예술공연 검색, 작품명 검색 예시 |

## 사용 API
| API | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 쓰는 페이지 |
|---|---|---|---|---|
| TMDB | TMDB | https://api.themoviedb.org/3/movie/now_playing?api_key=KEY&language=ko-KR | TMDB_KEY | 보드, 상세, 박스오피스(포스터) |
| KOBIS | 영화진흥위원회 | https://www.kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=KEY&targetDt=YYYYMMDD | KOBIS_KEY | 박스오피스 |
| iTunes Search API | Apple | https://itunes.apple.com/search?term=QUERY&media=music&limit=5 | 없음 | 플러스원 |
| 문화예술공연(통합) API | 문화공공데이터광장(KCISA) | https://api.kcisa.kr/openapi/CNV_060/request?serviceKey=KEY&numOfRows=12&pageNo=1&type=json&title=QUERY | DATA_GO_KR_KEY | 플러스원 |

문화예술공연 검색은 작품명이나 공연명을 2자 이상 입력합니다. 검색 예시 버튼은 API 검색을 실행하며, 호출 제한 오류(429)일 때 표시되는 예시 작품은 실제 공연 일정이 아닙니다.

## 기능 확인표
| 기능 | 상태(완성, 일부, 없음) | 시연 방법 |
|---|---|---|
| 1 TMDB 실시간 목록 | 완성 | index.html 접속 후 상영 중 영화 목록 확인 |
| 2 요청을 바꾸는 검색 | 완성 | 검색창에 제목 입력 후 Enter |
| 3 정렬 2가지 | 완성 | 정렬 선택(평점순, 최신순, 제목순) 변경 |
| 4 상세 두 번째 호출(목록에 없던 정보 2개) | 완성 | 영화 카드 클릭 후 detail.html?id=... 화면 확인 |
| 5 찜과 찜 모두 지우기 |완성  | 찜 버튼 클릭으로 저장/해제 및 찜 모두 지우기 확인 |
| 6 KOBIS 박스오피스 + TMDB 영화 포스터 매칭 | 완성 | boxoffice.html 접속 후 순위 및 포스터 확인 |
| 플러스원 페이지(키가 필요한 API) | 완성(문화예술 부분에 API가 문제가 잆음) | pages/2651017/index.html에서 OST 검색·미리듣기, 문화예술공연 검색 및 예시 버튼 확인 |
| 도전 과제(했다면 이름) | 없음 | - |

## 주고받은 페이지
보낸 PR(아웃바운드: 내 플러스원을 받아 간 사람)

| 받아 간 사람 아이디 | PR 링크 |
|---|---|
| | |

받은 PR(인바운드: 내 사이트 메뉴에 단 동료 페이지)

| 보낸 사람 아이디 | 페이지 이름 | PR 링크 |
|---|---|---|
| | | |

## 첫 사용자 의견과 고친 것
- 받은 의견 3줄 :
- 고친 것 1개 :

## 생성형 AI 사용 내역 (없으면 "없음")
- 코드중에 틀린것과 스라이드에서 내가 모르는 것을 질문 했다.
