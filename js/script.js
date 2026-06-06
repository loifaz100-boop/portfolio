const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");

// Đánh dấu trang hiện tại để người dùng biết mình đang ở đâu.
const currentPage = window.location.pathname.split("/").pop() || "index.html";
navItems.forEach((link) => {
  const linkPage = link.getAttribute("href");

  if (linkPage === currentPage) {
    link.classList.add("is-active");
    link.setAttribute("aria-current", "page");
  }
});

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");

    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Đóng menu" : "Mở menu");
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Mở menu");
    });
  });
}

// Reveal animation nhẹ khi từng khối nội dung đi vào viewport.
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const projectDetails = {
  computer: {
    title: "Máy tính và thiết bị ngoại vi",
    description:
      "Bài tập tập trung vào cấu trúc cơ bản của máy tính, vai trò của CPU, RAM, bộ nhớ lưu trữ và các thiết bị ngoại vi. Sản phẩm nên có ảnh chụp hoặc sơ đồ minh họa cấu hình đã tìm hiểu.",
    files: [
      { label: "Mở PDF Bài 1", href: "files/bai-1-thao-tac-tep-thu-muc.pdf" }
    ]
  },
  data: {
    title: "Khai thác dữ liệu và thông tin",
    description:
      "Bài tập ghi lại quá trình tìm kiếm thông tin, đánh giá nguồn, chọn lọc dữ liệu quan trọng và trình bày kết quả theo hướng dễ kiểm chứng.",
    files: [
      { label: "Mở PDF Bài 2", href: "files/bai-2-khai-thac-du-lieu.pdf" }
    ]
  },
  ai: {
    title: "Tổng quan về trí tuệ nhân tạo",
    description:
      "Bài tập giới thiệu khái niệm AI, các ứng dụng gần gũi trong học tập và cách cải thiện prompt để nhận được kết quả phù hợp hơn.",
    files: [
      { label: "Mở PDF Bài 3", href: "files/bai-3-tong-quan-ai-prompt.pdf" }
    ]
  },
  collaboration: {
    title: "Giao tiếp và hợp tác trong môi trường số",
    description:
      "Bài tập minh chứng việc sử dụng công cụ trực tuyến để phân công nhiệm vụ, trao đổi tài liệu, theo dõi tiến độ và phối hợp hiệu quả trong nhóm.",
    files: [
      { label: "Mở PDF Bài 4", href: "files/bai-4-hop-tac-truc-tuyen.pdf" }
    ]
  },
  content: {
    title: "Sáng tạo nội dung số",
    description:
      "Bài tập trình bày sản phẩm nội dung số như hình ảnh, bài viết hoặc video ngắn, có mục tiêu truyền đạt rõ ràng và bố cục nhất quán.",
    files: [
      { label: "Mở sản phẩm Bài 5 PDF", href: "files/bai-5-sang-tao-noi-dung.pdf" },
      { label: "Mở quy trình Bài 5 PDF", href: "files/bai-5-quy-trinh.pdf" }
    ]
  },
  integrity: {
    title: "An toàn và liêm chính học thuật",
    description:
      "Bài tập xây dựng nguyên tắc sử dụng công nghệ và AI có trách nhiệm, bảo vệ dữ liệu cá nhân, trích dẫn nguồn và tôn trọng bản quyền.",
    files: [
      { label: "Mở PDF Bài 6", href: "files/bai-6-an-toan-liem-chinh-ai.pdf" }
    ]
  }
};

const dialog = document.querySelector("#project-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogFiles = document.querySelector("#dialog-files");
const dialogClose = document.querySelector(".dialog-close");
const detailButtons = document.querySelectorAll("[data-project]");

detailButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const project = projectDetails[button.dataset.project];

    if (!project || !dialog) {
      return;
    }

    dialogTitle.textContent = project.title;
    dialogDescription.textContent = project.description;
    dialogFiles.innerHTML = "";

    project.files.forEach((file) => {
      const link = document.createElement("a");
      link.className = "btn btn-primary";
      link.href = file.href;
      link.textContent = file.label;
      link.target = "_blank";
      link.rel = "noopener";
      dialogFiles.appendChild(link);
    });

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      const fileList = project.files.map((file) => `${file.label}: ${file.href}`).join("\n");
      alert(`${project.title}\n\n${project.description}\n\n${fileList}`);
    }
  });
});

if (dialogClose && dialog) {
  dialogClose.addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}
