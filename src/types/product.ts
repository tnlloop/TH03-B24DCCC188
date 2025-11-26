export type Category = 'Điện tử' | 'Quần áo' | 'Đồ ăn' | 'Sách' | 'Khác';

export interface Product {
  id: number; // có thể dùng uuid string nếu muốn
  ten: string;
  danhMuc: Category;
  gia: number;
  soLuong: number;
  moTa?: string;
}
