import type { Menu,Tab } from "../../type";

// 카테고리 탭에 보여 줄 이름 ("전체"는 모든 메뉴)
export const categories:Tab[] = ["전체", "타코", "부리또 & 퀘사디아", "사이드 & 나초", "음료"];

// category는 위 categories 중 하나예요
export const menus:Menu[] = [
    // 1. 타코 (Tacos)
    {
        id: 1,
        name: "까르니따스 타코",
        category: "타코",
        price: 5500,
        emoji: "🌮",
        color: "#FAD7A0",
        desc: "오랜 시간 부드럽게 조리한 멕시칸 스타일 풀드포크 타코",
        hot: "아가맛",
        recommend:"best",
    },
    {
        id: 2,
        name: "까르네 아사다 타코",
        category: "타코",
        price: 6000,
        emoji: "🥩",
        color: "#F5B7B1",
        desc: "직화로 구워 불향을 입힌 소고기 스테이크와 라임의 조화",
        hot: "1단계"
    },
    {
        id: 3,
        name: "알 파스토르 타코",
        category: "타코",
        price: 5800,
        emoji: "🍍",
        color: "#F9E79F",
        desc: "특제 고추 양념 돼지고기와 구운 파인애플이 어우러진 타코",
        hot: "2단계",
        recommend:"추천"
    },
    {
        id: 4,
        name: "비리아 타코",
        category: "타코",
        price: 6500,
        emoji: "🍲",
        color: "#EDBB99",
        desc: "진한 소고기 스튜와 치즈를 채워 콘소메 국물에 찍어 먹는 타코",
        hot: "2단계"
    },
    {
        id: 5,
        name: "디아블로 쉬림프 타코",
        category: "타코",
        price: 6800,
        emoji: "🍤",
        color: "#D9534F",
        desc: "하바네로 소스로 화끈하게 볶아낸 통새우 타코",
        hot: "3단계"
    },

    // 2. 부리또 & 퀘사디아 (Burritos & Quesadillas)
    {
        id: 6,
        name: "클래식 치킨 부리또",
        category: "부리또 & 퀘사디아",
        price: 11500,
        emoji: "🌯",
        color: "#FCF3CF",
        desc: "그릴드 치킨, 멕시칸 라이스, 블랙빈을 또띠아로 감싼 든든한 한 끼",
        hot: "아가맛",
        recommend:"best",
    },
    {
        id: 7,
        name: "비프 치즈 부리또",
        category: "부리또 & 퀘사디아",
        price: 12500,
        emoji: "🌯",
        color: "#E6B0AA",
        desc: "육즙 가득한 소고기와 사워크림, 체다치즈가 어우러진 부리또",
        hot: "1단계",
        recommend:"추천"
    },
    {
        id: 8,
        name: "치폴레 포크 부리또",
        category: "부리또 & 퀘사디아",
        price: 12000,
        emoji: "🌶️",
        color: "#F0B27A",
        desc: "훈제 할라피뇨인 치폴레 소스로 매콤함을 더한 돼지고기 부리또",
        hot: "2단계"
    },
    {
        id: 9,
        name: "트리플 치즈 퀘사디아",
        category: "부리또 & 퀘사디아",
        price: 10500,
        emoji: "🧀",
        color: "#FDEBD0",
        desc: "체다, 모짜렐라, 몬테레이 잭 세 가지 치즈를 듬뿍 넣고 구운 퀘사디아",
        hot: "아가맛",
        recommend:"추천"
    },
    {
        id: 10,
        name: "할라피뇨 치킨 퀘사디아",
        category: "부리또 & 퀘사디아",
        price: 12000,
        emoji: "🫓",
        color: "#A9DFBF",
        desc: "담백한 닭가슴살과 알싸한 할라피뇨 피클이 들어간 바삭한 퀘사디아",
        hot: "2단계"
    },

    // 3. 사이드 & 나초 (Sides & Nachos)
    {
        id: 11,
        name: "과카몰리 & 칩스",
        category: "사이드 & 나초",
        price: 8500,
        emoji: "🥑",
        color: "#ABEBC6",
        desc: "신선한 아보카도를 으깨 만든 과카몰리와 갓 튀긴 또띠아 칩",
        hot: "아가맛"
    },
    {
        id: 12,
        name: "치즈 나초 그란데",
        category: "사이드 & 나초",
        price: 13000,
        emoji: "🧀",
        color: "#F7DC6F",
        desc: "나초 칩 위에 따뜻한 치즈 소스, 살사, 사워크림을 듬뿍 올린 메뉴",
        hot: "1단계",
        recommend:"best",
    },
    {
        id: 13,
        name: "엘로떼 (멕시칸 옥수수)",
        category: "사이드 & 나초",
        price: 6500,
        emoji: "🌽",
        color: "#FFF2B2",
        desc: "구운 옥수수에 마요네즈, 꼬띠하 치즈, 칠리 파우더를 뿌린 길거리 간식",
        hot: "1단계",
        recommend:"추천"
    },
    {
        id: 14,
        name: "칠리 콘 까르네 프라이즈",
        category: "사이드 & 나초",
        price: 11000,
        emoji: "🍟",
        color: "#F1948A",
        desc: "바삭한 감자튀김 위에 매콤한 다진 소고기 칠리 소스를 얹은 사이드",
        hot: "2단계"
    },
    {
        id: 15,
        name: "하바네로 버팔로 윙",
        category: "사이드 & 나초",
        price: 12500,
        emoji: "🍗",
        color: "#C93B3B",
        desc: "강렬한 하바네로 페퍼 소스를 입혀 중독성 있게 매운 치킨 윙",
        hot: "3단계"
    },

    // 4. 음료 (Drinks - 논알콜)
    {
        id: 16,
        name: "오르차타",
        category: "음료",
        price: 5000,
        emoji: "🥛",
        color: "#E8DAEF",
        desc: "쌀과 시나몬, 바닐라로 만들어 달콤하고 고소한 멕시코 전통 음료",
        hot: "아가맛"
    },
    {
        id: 17,
        name: "하마이까",
        category: "음료",
        price: 5000,
        emoji: "🌺",
        color: "#F2D7D5",
        desc: "말린 히비스커스 꽃잎을 우려내 새콤달콤하고 청량한 아이스티",
        hot: "아가맛",
        recommend:"best",
    },
    {
        id: 18,
        name: "하리토스 만다린",
        category: "음료",
        price: 4500,
        emoji: "🍊",
        color: "#FDE2C4",
        desc: "천연 사탕수수 설탕을 사용한 멕시코 대표 과일 탄산음료",
        hot: "아가맛"
    },
    {
        id: 19,
        name: "타마린드 에이드",
        category: "음료",
        price: 5500,
        emoji: "🍹",
        color: "#D7BDE2",
        desc: "열대 과일 타마린드 과육으로 만든 새콤달콤하고 독특한 멕시코 전통 음료",
        hot: "아가맛"
    },
    {
        id: 20,
        name: "망고 칠리 에이드",
        category: "음료",
        price: 6000,
        emoji: "🥭",
        color: "#FFE5B4",
        desc: "달콤한 망고 에이드 컵 테두리에 매콤짭짤한 타힌 가루를 묻힌 음료",
        hot: "1단계"
    },
    {
        id: 21,
        name: "할라피뇨 라임 에이드",
        category: "음료",
        price: 6000,
        emoji: "🍋",
        color: "#D4EFDF",
        desc: "상큼한 생라임 에이드에 알싸한 할라피뇨를 더해 깔끔하게 매콤한 음료",
        hot: "2단계",
        recommend:"추천"
    }
];
