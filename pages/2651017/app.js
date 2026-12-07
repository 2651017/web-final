/* 페이지: OST·테마곡(pages/2651017/index.html)   만든 사람: 2651017
   맡은 기능: iTunes Search API로 영화 OST·테마곡 검색, 커버·30초 미리듣기, 상태 안내
   수업 밖 문법: 없음
   생성형 AI 사용 기록: README.md의 생성형 AI 사용 내역 참고 */

// iTunes Search API 요청 주소 만들기
function itunesUrl(term) {
  const query = new URLSearchParams();
  query.set("term", term);
  query.set("media", "music");
  query.set("limit", "15");
  return "https://itunes.apple.com/search?" + query.toString();
}

// OST 목록 불러오기
async function loadOst(term, useDemoFallback) {
  const listEl = document.getElementById("ost-list");
  if (!listEl) return;

  const demoNotice = document.getElementById("sample-demo-note");
  if (demoNotice) {
    demoNotice.remove();
  }

  const keyword = String(term || "").trim();
  if (!keyword) {
    listEl.innerHTML = "";
    setState(listEl, "empty", "영화 제목이나 OST 키워드를 입력해 보세요.");
    return;
  }

  setState(listEl, "loading", `"${keyword}" OST를 불러오는 중입니다.`);
  try {
    const data = await fetchJSON(itunesUrl(keyword));
    const tracks = Array.isArray(data.results) ? data.results : [];
    if (useDemoFallback && tracks.length === 0) {
      const demoData = await fetchJSON(itunesUrl("interstellar ost"));
      const demoTracks = Array.isArray(demoData.results) ? demoData.results : [];
      if (demoTracks.length > 0) {
        setState(listEl, "done", "");
        renderOstList(demoTracks);
        showDemoNotice(listEl);
        return;
      }
    }
    setState(listEl, "done", "");
    renderOstList(tracks);
  } catch (err) {
    listEl.innerHTML = "";
    setState(listEl, "error", "OST를 불러오지 못했습니다(" + err.message + ")");
  }
}

function showDemoNotice(listEl) {
  const notice = document.createElement("p");
  notice.id = "sample-demo-note";
  notice.className = "sample-demo-note";
  notice.setAttribute("role", "status");
  notice.textContent = "샘플 영화는 가상 작품이라 실제 OST 대신 인터스텔라 데모 음악을 표시합니다.";
  listEl.before(notice);
}

// 트랙 목록 그리기
function renderOstList(tracks) {
  const listEl = document.getElementById("ost-list");
  if (!listEl) return;

  if (tracks.length === 0) {
    listEl.innerHTML = "";
    setState(listEl, "empty", "검색된 OST 트랙이 없습니다.");
    return;
  }

  let html = "";
  for (const t of tracks) {
    const title = escapeHTML(t.trackName || "제목 없음");
    const artist = escapeHTML(t.artistName || "아티스트 미상");
    const album = escapeHTML(t.collectionName || "앨범 정보 없음");
    const cover = t.artworkUrl100
      ? `<img class="ost-cover" src="${escapeHTML(t.artworkUrl100)}" alt="${title} 앨범 커버">`
      : `<div class="ost-cover ost-cover-empty">${escapeHTML((t.trackName || "?")[0])}</div>`;
    const preview = t.previewUrl
      ? `<audio controls preload="none" src="${escapeHTML(t.previewUrl)}"></audio>`
      : `<span class="no-preview">미리듣기 없음</span>`;

    html += `
      <li class="ost-item">
        ${cover}
        <div class="ost-info">
          <h2>${title}</h2>
          <p class="ost-meta">${artist} · ${album}</p>
          <div class="ost-audio">${preview}</div>
        </div>
      </li>`;
  }
  listEl.innerHTML = html;
}

// 보드에서 ?movie=영화제목 으로 넘어온 경우 자동 검색
function initOstPage() {
  const input = document.getElementById("ost-search-input");
  const btn = document.getElementById("ost-search-btn");

  if (input) {
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        loadOst(input.value);
      }
    });
  }

  if (btn && input) {
    btn.addEventListener("click", function () {
      loadOst(input.value);
    });
  }

  const movieParam = getParam("movie");
  if (movieParam) {
    const initialTerm = movieParam + " ost";
    if (input) {
      input.value = initialTerm;
    }
    loadOst(initialTerm, getParam("sample") === "1");
  } else {
    loadOst("interstellar ost");
  }
}

initOstPage();

async function loadPluseOne(){
  const result = document.getElementById("result");
const key = getKey
if (key===""){
  setState(result, "error","이 폴더의 key.js에 DATA_GO_KR_KEY가 없습니다")
  return;
}
setState(result, "loading","공연 정보를 불러오는 중 입니다.");
const url=https://www.culture.go.kr/data/openapi/getSwagger.do?openApiId=0c29c361-502b-4e15-a9c3-61502bfe15c1&csrfToken=94fce7a5-e609-4462-b95c-c508c4b3cd7c&id=580;