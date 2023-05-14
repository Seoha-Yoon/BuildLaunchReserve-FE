# relaxzon_mvp_fe

- node version 18.16.0
- formatter : prettier Extention 설치 및 적용

### 폴더구조
```
📦node_modules/            # project dependencies
📦public/                  # 정적 파일 관리
📦src/
 ┣ 📂assets/               # 컴포넌트에서 사용되는 이미지 관리
 ┣ 📂components/           # component 관리
 ┃ ┣ 📂atoms/
 ┃ ┣ 📂molecules/
 ┃ ┣ 📂organisms/
 ┃ ┣ 📂templates/
 ┣ 📂model/                # model 관리 (type, ex: reservation시 필요한 data model)
 ┣ 📂pages/                # page 관리
 ┣ 📂services/             # 공통 서비스 관리 (ex: api 공통 등)
 ┣ 📜App.tsx               # 최상위 component
 ┣ 📜index.tsx             
 ┗ 📜theme.ts              # 앱의 테마 관리 (ex: 색상 interface, createTheme)
📜package-lock.json
📜package.json
📜tsconfig.json
```

test commit