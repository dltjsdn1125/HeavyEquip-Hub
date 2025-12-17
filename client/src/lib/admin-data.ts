export interface User {
  id: string;
  name: string;
  email: string;
  type: "individual" | "dealer";
  phone: string;
  joinDate: string;
  status: "active" | "suspended";
  reportCount: number;
}

export const USERS: User[] = [
  { id: "1", name: "김철수", email: "kim@example.com", type: "individual", phone: "010-1234-5678", joinDate: "2024-01-15", status: "active", reportCount: 0 },
  { id: "2", name: "이영희", email: "lee@example.com", type: "individual", phone: "010-9876-5432", joinDate: "2024-02-20", status: "active", reportCount: 1 },
  { id: "3", name: "박민수", email: "park@example.com", type: "individual", phone: "010-5555-4444", joinDate: "2024-03-10", status: "suspended", reportCount: 3 },
  { id: "4", name: "경기건설기계", email: "gyeonggi@dealer.com", type: "dealer", phone: "010-1111-2222", joinDate: "2023-11-05", status: "active", reportCount: 0 },
  { id: "5", name: "대구중기매매", email: "daegu@dealer.com", type: "dealer", phone: "010-3333-7777", joinDate: "2023-12-12", status: "active", reportCount: 0 },
  { id: "6", name: "최상호", email: "choi@example.com", type: "individual", phone: "010-6666-9999", joinDate: "2024-04-01", status: "active", reportCount: 0 },
  { id: "7", name: "강원건설", email: "gangwon@dealer.com", type: "dealer", phone: "010-7777-8888", joinDate: "2024-01-05", status: "active", reportCount: 0 },
  { id: "8", name: "불량사용자", email: "bad@example.com", type: "individual", phone: "010-0000-0000", joinDate: "2024-05-15", status: "suspended", reportCount: 5 },
];

export interface Report {
  id: string;
  targetId: string; // product id or post id
  targetType: "product" | "post" | "comment";
  reporter: string;
  reason: string;
  date: string;
  status: "pending" | "resolved" | "rejected";
}

export const REPORTS: Report[] = [
  { id: "101", targetId: "2", targetType: "product", reporter: "김철수", reason: "허위 매물 의심 (가격이 너무 저렴함)", date: "2024-12-16", status: "pending" },
  { id: "102", targetId: "5", targetType: "post", reporter: "이영희", reason: "욕설 및 비방", date: "2024-12-15", status: "resolved" },
  { id: "103", targetId: "1", targetType: "product", reporter: "박민수", reason: "이미 판매된 상품임", date: "2024-12-14", status: "pending" },
];
