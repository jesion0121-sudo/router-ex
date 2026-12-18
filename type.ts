export type Category = "타코" | "부리또 & 퀘사디아" | "사이드 & 나초" | "음료"

export type Tab = "전체" | Category

export type Menu = {
  id: number,
  name: string,
  category: string,
  price: number,
  emoji: string,
  color: string,
  desc: string,
  hot: string,
  recommend?: string
}

export type CartItem = Menu & {count:number}

export type OrderInfo = {count:number, total:number}