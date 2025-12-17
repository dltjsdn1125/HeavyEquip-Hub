import heroImage from "@assets/generated_images/hero_background_of_heavy_construction_equipment.png";
import excavatorHyundai from "@assets/generated_images/orange_hyundai_excavator_side_view.png";
import excavatorDoosan from "@assets/generated_images/yellow_doosan_excavator_front_view.png";
import excavatorVolvo from "@assets/generated_images/yellow_volvo_excavator_working.png";

export interface Product {
  id: string;
  manufacturer: "Hyundai" | "Doosan" | "Volvo" | "Kobelco" | "Hitachi" | "CAT";
  modelName: string;
  tonnage: number;
  year: number;
  hours: number;
  price: number; // in Man-won (10,000 KRW)
  location: string;
  imageUrl: string;
  description: string;
  seller: {
    name: string;
    type: "dealer" | "individual";
    rating: number;
    phone: string;
  };
  featured?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "1",
    manufacturer: "Hyundai",
    modelName: "HX300A",
    tonnage: 30,
    year: 2022,
    hours: 1200,
    price: 14500,
    location: "경기 화성시",
    imageUrl: excavatorHyundai,
    description: "신차급 컨디션입니다. 주기적으로 정비받았으며, 하부 상태 최상입니다. 바로 현장 투입 가능합니다.",
    seller: { name: "경기건설기계", type: "dealer", rating: 4.8, phone: "010-1234-5678" },
    featured: true
  },
  {
    id: "2",
    manufacturer: "Doosan",
    modelName: "DX140W-5K",
    tonnage: 14,
    year: 2019,
    hours: 4500,
    price: 8200,
    location: "충남 천안시",
    imageUrl: excavatorDoosan,
    description: "무사고 차량입니다. 타이어 80% 남았습니다. 엔진 오일 교환 완료.",
    seller: { name: "김철수", type: "individual", rating: 4.5, phone: "010-9876-5432" },
    featured: true
  },
  {
    id: "3",
    manufacturer: "Volvo",
    modelName: "EC60E",
    tonnage: 6,
    year: 2020,
    hours: 2800,
    price: 4800,
    location: "경북 구미시",
    imageUrl: excavatorVolvo,
    description: "법인 관리 차량. 풀옵션 장착되어 있습니다. 회전링크 포함.",
    seller: { name: "대구중기매매", type: "dealer", rating: 4.9, phone: "010-5555-4444" },
    featured: true
  },
  {
    id: "4",
    manufacturer: "Doosan",
    modelName: "DX55-5K",
    tonnage: 5,
    year: 2018,
    hours: 5200,
    price: 3500,
    location: "전북 전주시",
    imageUrl: excavatorDoosan,
    description: "농장용으로 사용했습니다. 상태 양호합니다. 가격 협의 가능.",
    seller: { name: "이영희", type: "individual", rating: 4.0, phone: "010-1111-2222" },
    featured: false
  },
  {
    id: "5",
    manufacturer: "Hyundai",
    modelName: "R140W",
    tonnage: 14,
    year: 2015,
    hours: 8900,
    price: 5500,
    location: "경기 평택시",
    imageUrl: excavatorHyundai,
    description: "연식 대비 관리 잘 되었습니다. 펌프 교체 완료.",
    seller: { name: "평택중기", type: "dealer", rating: 4.2, phone: "010-3333-7777" },
    featured: false
  },
  {
    id: "6",
    manufacturer: "Volvo",
    modelName: "EC300E",
    tonnage: 30,
    year: 2021,
    hours: 1500,
    price: 18000,
    location: "강원 원주시",
    imageUrl: excavatorVolvo,
    description: "대형 현장에서만 사용. 엔진 상태 A급.",
    seller: { name: "강원건설", type: "dealer", rating: 4.7, phone: "010-6666-9999" },
    featured: false
  }
];

export const POSTS = [
  {
    id: 1,
    title: "요즘 6W 굴삭기 시세가 어떻게 되나요?",
    author: "굴착기초보",
    date: "2024-12-16",
    views: 142,
    comments: 5,
    tag: "시세문의"
  },
  {
    id: 2,
    title: "유압유 교체 주기 질문드립니다.",
    author: "현장소장",
    date: "2024-12-15",
    views: 89,
    comments: 2,
    tag: "정비"
  },
  {
    id: 3,
    title: "중고 거래시 주의해야 할 점 정리 (필독)",
    author: "관리자",
    date: "2024-12-01",
    views: 1205,
    comments: 12,
    tag: "공지"
  }
];
