# 영화 OST·테마곡 찾기 (`2651017`)

- **API**: iTunes Search API (`https://itunes.apple.com/search`), 문화공공데이터광장 문화예술공연 API (`https://api.kcisa.kr/openapi/CNV_060/request`)
- **입력값 행방**: 검색창이나 보드에서 전달된 영화 제목 키워드는 iTunes Search API의 `term`으로, 문화예술공연 검색어는 API의 `title`로 전송해 조회하며, 이 사이트에는 저장하지 않습니다.
- **저장값**: 이 페이지 자체에서 `localStorage`에 별도로 저장하는 값은 없습니다.