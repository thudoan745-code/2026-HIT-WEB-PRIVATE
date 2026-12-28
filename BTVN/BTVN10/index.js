const projects = [
    { id: 1, name: "Website Bán Hàng", budget: 15000000, status: "completed", deadline: "2026-10-15" },
    { id: 2, name: "App Quản Lý Chi Tiêu", budget: 8000000, status: "in-progress", deadline: "2026-12-25" },
    { id: 3, name: "Hệ Thống Đặt Vé", budget: 25000000, status: "in-progress", deadline: "2026-11-30" },
    { id: 4, name: "Landing Page Sự Kiện", budget: 5000000, status: "completed", deadline: "2026-09-01" },
    { id: 5, name: "Nền Tảng Học Trực Tuyến", budget: 40000000, status: "pending", deadline: "2027-02-10" }
];

//Dùng forEach() để in thông tin từng dự án theo định dạng "Dự án: [name] - Ngân sách: [budget] VNĐ".
projects.forEach((project) => {
    console.log(`Dự án: ${project.name} - Ngân sách: ${project.budget} VNĐ`);
});



//Dùng map() để tạo mảng mới projectSummaries chỉ chứa các object rút gọn gồm hai thuộc tính name và isHighBudget. isHighBudget là true nếu budget >= 15000000, ngược lại là false.
const projectSummaries = projects.map((project) => ({
    name: project.name,
    isHighBudget: project.budget >= 15000000
}));
console.log("projectSummaries:", projectSummaries);

//Dùng filter() để lọc danh sách các dự án đang thực hiện (status === "in-progress") và có ngân sách trên 10.000.000.
const inProgressHighBudget = projects.filter(
    (project) => project.status === "in-progress" && project.budget > 10000000
);
console.log("Dự án đang thực hiện có ngân sách trên 10.000.000:", inProgressHighBudget);

//Dùng find() để tìm dự án đầu tiên có trạng thái đã hoàn thành (status === "completed").
const firstCompletedProject = projects.find(
    (project) => project.status === "completed"
);
console.log("Dự án đầu tiên đã hoàn thành:", firstCompletedProject);

//Dùng some() để kiểm tra trong danh sách có ít nhất một dự án đang ở trạng thái chờ (status === "pending") hay không.
const hasPendingProject = projects.some(
    (project) => project.status === "pending"
);
console.log("Có ít nhất một dự án đang chờ:", hasPendingProject);

//Dùng every() để kiểm tra tất cả các dự án có ngân sách tối thiểu từ 5.000.000 trở lên hay không.
const allMeetMinBudget = projects.every(
    (project) => project.budget >= 5000000
);
console.log("Tất cả dự án có ngân sách tối thiểu 5.000.000:", allMeetMinBudget);

//Dùng sort() để sắp xếp danh sách dự án theo budget giảm dần. Nên sao chép mảng trước khi sort bằng [...projects] nếu muốn giữ thứ tự mảng gốc.
const sortedProjects = [...projects].sort((a, b) => b.budget - a.budget);
console.log("Danh sách dự án theo ngân sách giảm dần:", sortedProjects);

//Kết hợp filter() và Date để lọc các dự án bị trễ hạn so với ngày mốc 14/12/2026. Dự án trễ hạn có status !== "completed" và new Date(deadline) < new Date("2026-12-14").
const referenceDate = new Date("2026-12-14");
const overdueProjects = projects.filter(
    (project) => project.status !== "completed" && new Date(project.deadline) < referenceDate
);
console.log("Các dự án bị trễ hạn so với 14/12/2026:", overdueProjects);

//Dùng Object.entries() với dự án đầu tiên (projects[0]) và in từng cặp key: value của dự án đó.
Object.entries(projects[0]).forEach(([key, value]) => {
    console.log(`${key}: ${value}`);
});