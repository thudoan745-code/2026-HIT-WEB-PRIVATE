const products = [
  {
    id: 1,
    name: "Bàn phím cơ",
    price: 1200000,
    stock: 15,
    discountCode: "SALE10",
    isFeatured: true,
  },
  {
    id: 2,
    name: "Chuột không dây",
    price: 450000,
    stock: 0,
    discountCode: "",
    isFeatured: false,
  },
  {
    id: 3,
    name: "Tai nghe chụp tai",
    price: "850000",
    stock: 8,
    discountCode: null,
    isFeatured: true,
  },
  {
    id: 4,
    name: "Lót chuột cỡ lớn",
    price: 150000,
    stock: 25,
    discountCode: "0",
    isFeatured: false,
  },
  {
    id: 5,
    name: "Giá đỡ laptop",
    price: 320000,
    stock: -2,
    discountCode: undefined,
    isFeatured: false,
  },
];
// Câu 1a: Dùng vòng lặp xuất ra ds tất cả sản phẩm (tên và giá) bằng template literal

for(let i=0; i < products.length; i++) {
  console.log(`Tên sản phẩm: ${products[i].name}, Giá: ${products[i].price}`);
}


// Câu 1b: Dùng vòng lặp xuất ra ds tên các sản phẩm đang nổi bật (isFeatured === true)
for(let i=0; i < products.length; i++) {
  if(products[i].isFeatured === true) {
    console.log(`Tên sản phẩm nổi bật: ${products[i].name}`);
  }
}

// Câu 1c: Dùng vòng lặp xuất ra ds sản phẩm có mã giảm giá hợp lệ (giá trị discountCode là truthy)
for(let i=0; i < products.length; i++) {
  if(products[i].discountCode) {
    console.log(`Tên sản phẩm có mã giảm giá hợp lệ: ${products[i].name}`);
  }
}

//Câu 2a: Dùng vòng lặp kiểm tra và in ra những sản phẩm có tồn kho âm để báo lỗi dữ liệu
for(let i=0; i < products.length; i++) {
  if(products[i].stock < 0) {
    console.log(`Lỗi dữ liệu: Sản phẩm ${products[i].name} có tồn kho âm (${products[i].stock})`);
  }
}

//Câu 2b: Dùng vòng lặp kiểm tra xem trong mảng có sản phẩm nào hết hàng (stock === 0) hay không và in kết quả.
let hasOutOfStock = false;
for(let i=0; i < products.length; i++) {
  if(products[i].stock === 0) {
    hasOutOfStock = true;
    console.log(`Sản phẩm hết hàng: ${products[i].name}`);
  }
}
if(!hasOutOfStock) {
  console.log("Không có sản phẩm nào hết hàng.");
}

//Câu 2c: Dùng vòng lặp kiểm tra từng sản phẩm xem price có đang là kiểu number hay không, in tên sản phẩm kèm kết quả kiểm tra.
for(let i=0; i < products.length; i++) {
  const isPriceNumber = typeof products[i].price === "number";
  console.log(`Sản phẩm: ${products[i].name}, Giá có phải là number không? ${isPriceNumber}`);
}

//Câu 3a: Dùng vòng lặp tính tổng giá trị hàng tồn kho của toàn bộ ds( nhớ chuyển price sang số trước khi nhân với stock)
let totalValue = 0;
for (let i = 0; i < products.length; i++) {
  totalValue += Number(products[i].price) * products[i].stock;
}
console.log(`Tổng giá trị hàng tồn kho: ${totalValue}`);

//Câu 3b: Dùng vòng lặp đếm xem có bao nhiêu sản phẩm còn hàng( stock lớn hơn 0) và bao nhiêu sản phẩm không còn hàng
let inStockCount = 0;
let outOfStockCount = 0;
for (let i = 0; i < products.length; i++) {
  if (products[i].stock > 0) {
    inStockCount++;
  } else {
    outOfStockCount++;
  }
}
console.log(`Số sản phẩm còn hàng: ${inStockCount}, Số sản phẩm không còn hàng: ${outOfStockCount}`);

// Câu 3c: Dùng vòng lặp tính tổng số lượng tồn kho hợp lệ(Chỉ cộng các sản phẩm có stock lớn hơn 0)
let totalValidStock = 0;
for (let i = 0; i < products.length; i++) {
  if (products[i].stock > 0) {
    totalValidStock += products[i].stock;
  }
}
console.log(`Tổng số lượng tồn kho hợp lệ: ${totalValidStock}`);

//Câu 4a: Dùng vòng lặp duyệt danh sách, bỏ qua (continue) các sản phẩm có stock nhỏ hơn hoặc bằng 0 và in tên các sản phẩm còn lại
for (let i = 0; i < products.length; i++) {
  if (products[i].stock <= 0) {
    continue;
  }
  console.log(`Sản phẩm còn hàng (4a): ${products[i].name}`);
}

// Câu 4b: Dùng vòng lặp duyệt danh sach và dừng hẳn (break) khi gặp sản phẩm có id === 3, in các sản phẩm đã duyệt trước đó 
for (let i = 0; i < products.length; i++) {
  if (products[i].id === 3) {
    break;
  }
  console.log(`Sản phẩm trước id 3 (4b): ${products[i].name}`);
}