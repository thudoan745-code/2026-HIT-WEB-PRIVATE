const users = [
  {
    id: 1,
    name: "Nguyễn Minh Anh",
    age: 22,
    points: 120,
    referralCode: "VIP2026",
    isActive: true,
  },
  {
    id: 2,
    name: "Trần Hoàng Nam",
    age: "25",
    points: 0,
    referralCode: "",
    isActive: false,
  },
  {
    id: 3,
    name: "Lê Thu Hà",
    age: 19,
    points: 85,
    referralCode: null,
    isActive: true,
  },
  {
    id: 4,
    name: "Phạm Gia Huy",
    age: 28,
    points: 200,
    referralCode: "0",
    isActive: false,
  },
  {
    id: 5,
    name: "Đỗ Phương Linh",
    age: 24,
    points: -15,
    referralCode: undefined,
    isActive: true,
  },
];

for (const i of users) {
  console.log(`Ten: ${i.name}, Diem thuong: ${i.points}`);
}

for (const i of users) {
  if (i.isActive === true) {
    console.log(`Ten: ${i.name} dang hoat dong`);
  }
}

for (const i of users) {
  if (Boolean(i.referralCode) === true) {
    console.log(`Ten: ${i.name} co ma gioi thieu hop le`);
  }
}

for (const i of users) {
  if (i.points < 0) {
    console.log(`Ten: ${i.name} co diem thuong am`);
  }
}

let checkZero = false;
for (const i of users) {
  if (i.points === 0) {
    checkZero = true;
    break;
  }
}
console.log(`Co nguoi dung diem bang 0 khong: ${checkZero}`);

for (const i of users) {
  typeof i.age === "number"
    ? console.log(`Ten: ${i.name} co age kieu number`)
    : console.log(`Ten: ${i.name} khong co age kieu number`);
}

let sumPoint = 0;
for (const i of users) {
  if (i.points > 0) {
    sumPoint += i.points;
  }
}
console.log(`Tong diem thuong hop le: ${sumPoint}`);

let totalMoney = 0;
for (const i of users) {
  totalMoney += Number(i.points) * 1000;
}
console.log(`Tong quy doi diem cua toan bo danh sach: ${totalMoney}`);

let countDuong = 0;
let countKhongDuong = 0;
for (const i of users) {
  if (i.points > 0) {
    countDuong++;
  } else {
    countKhongDuong++;
  }
}
console.log(`So nguoi co diem duong: ${countDuong}`);
console.log(`So nguoi khong co diem duong: ${countKhongDuong}`);

for (const i of users) {
  if (i.points <= 0) continue;
  console.log(`Ten: ${i.name}, Diem: ${i.points}`);
}

for (const i of users) {
  if (i.id === 3) break;
  console.log(`ID: ${i.id}, Ten: ${i.name}`);
}