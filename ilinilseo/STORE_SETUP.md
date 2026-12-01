# 갈피 — 전용 주소 만들기와 플레이 스토어 준비

앱 이름은 **갈피**로 바뀌었습니다. 플레이 스토어에 올리려면 갈피만 쓰는 전용 사이트(주소)가 있어야 해서, 아래 순서대로 한 번만 설정해 주세요.

> 저장소 폴더 이름은 그대로 `ilinilseo/`입니다. 폴더 이름을 바꾸면 지금 쓰는 주소(`/ilinilseo/`)가 바로 끊기기 때문에, 옮기는 동안은 두 주소가 함께 열리도록 그대로 둡니다.

## 1. Netlify에 갈피 전용 사이트 만들기 (5분)

병아리 정원(`chick-garden.netlify.app`)을 만들 때와 같은 방법입니다.

1. [app.netlify.com](https://app.netlify.com) 로그인 → **Add new site → Import an existing project**
2. **GitHub** → 저장소 `d2cquantum/OH_repository` 선택
3. 설정 화면에서
   - **Branch to deploy:** `main`
   - **Base directory:** `ilinilseo`
   - **Build command:** 비워 둠
   - **Publish directory:** 비워 둠 (폴더 안의 `netlify.toml`이 알아서 정함)
4. **Deploy** 누르기
5. 배포가 끝나면 **Site configuration → Change site name**에서 이름을 `galpi`로 바꾸기
   - 주소가 `https://galpi.netlify.app`이 됩니다
   - 이미 쓰이는 이름이면 `galpi-note`, `galpi-app`처럼 바꿔 주세요. **정한 주소를 알려 주시면** 안내 문구와 스토어 자료에 반영합니다

## 2. 조각 옮기기 (주소가 바뀌면 꼭 해야 함)

브라우저 저장 공간은 주소마다 따로라서, 새 주소의 갈피는 처음에 비어 있습니다. 백업으로 옮겨 주세요.

1. 지금 쓰는 앱(예전 주소 `skupricemonitoring.netlify.app/ilinilseo/`)에서 **설정 → 백업 내보내기** → 휴대폰에 백업 파일이 저장됨
2. 크롬으로 새 주소(`https://galpi.netlify.app`)를 열고 **⋮ → 앱 설치**
3. 새 갈피에서 **설정 → 백업 불러오기** → 방금 저장한 파일 고르기 → 조각·사진·서랍·책이 모두 옮겨짐
4. 잘 옮겨진 걸 확인한 뒤 홈 화면의 예전 앱 아이콘을 지우기
5. 공유 메뉴(유튜브·인스타그램 → 갈피)는 새로 설치한 앱에 붙습니다

예전 주소는 당분간 그대로 열립니다. 모두 옮긴 뒤 예전 주소를 닫을지는 나중에 정하면 됩니다.

## 3. 플레이 스토어 다음 단계 (전용 주소가 생긴 뒤)

1. **개발자 계정**: [play.google.com/console](https://play.google.com/console) 가입, 등록비 25달러, 본인 인증
2. **앱 파일 만들기**: [pwabuilder.com](https://www.pwabuilder.com)에 새 주소를 넣고 **Package for stores → Android**
   - 패키지 이름 예: `app.netlify.galpi` 또는 `com.d2cquantum.galpi` (한 번 정하면 바꿀 수 없음)
   - 받은 묶음 안의 **서명 키(.keystore)와 비밀번호는 꼭 따로 보관** (잃어버리면 앱 업데이트 불가)
   - 묶음 안의 `assetlinks.json` 내용을 알려 주시면, 이 폴더의 `.well-known/assetlinks.json`으로 추가해 주소와 앱을 연결합니다 (연결 전에는 앱 위에 주소창이 보임)
3. **비공개 테스트**: 개인 개발자 계정은 정식 출시 전에 테스터 12명 이상이 14일 동안 참여해야 합니다 (Play Console 안내를 함께 확인)
4. **스토어 등록 자료**: 앱 설명, 스크린샷, 대표 이미지(1024×500), 개인정보처리방침 페이지 → 준비해 드릴 수 있습니다
