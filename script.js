// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // INITIALIZE THIRD PARTY LIBS
  // ==========================================================================

  // 1. Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  } else {
    console.warn('Lucide icons CDN failed to load.');
  }

  // 2. Initialize Mermaid.js
  if (typeof mermaid !== 'undefined') {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'neutral',
      securityLevel: 'loose',
      flowchart: {
        useWidth: true,
        htmlLabels: true,
        curve: 'basis'
      }
    });
  } else {
    console.warn('Mermaid.js CDN failed to load.');
  }

  // ==========================================================================
  // SCROLL EFFECTS & ACTIVE LINKS
  // ==========================================================================
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Header shadow on scroll
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Update active nav link based on scroll position
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100; // Account for header height
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // ==========================================================================
  // MOBILE MENU TOGGLE
  // ==========================================================================
  const menuToggle = document.getElementById('menu-toggle');
  const navLinksContainer = document.getElementById('nav-links');

  if (menuToggle && navLinksContainer) {
    menuToggle.addEventListener('click', () => {
      navLinksContainer.classList.toggle('open');

      // Toggle menu icon
      const icon = menuToggle.querySelector('i');
      if (icon) {
        const isMenuOpen = navLinksContainer.classList.contains('open');
        icon.setAttribute('data-lucide', isMenuOpen ? 'x' : 'menu');
        lucide.createIcons(); // Re-render icons
      }
    });

    // Close menu when clicking nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('open');
        const icon = menuToggle.querySelector('i');
        if (icon) {
          icon.setAttribute('data-lucide', 'menu');
          lucide.createIcons();
        }
      });
    });
  }

  // ==========================================================================
  // CONTACT FORM VALIDATION & SUCCESS STATE
  // ==========================================================================
  const contactForm = document.getElementById('contact-form');
  const formContainer = document.querySelector('.contact-form-container');

  if (contactForm && formContainer) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');

      // Loading State
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i data-lucide="loader-2" class="animate-spin"></i> Đang gửi...`;
      lucide.createIcons();

      // Simulate API Send Request (Delay 1.5s)
      setTimeout(() => {
        // Smooth transition to Success Card
        formContainer.style.opacity = '0';

        setTimeout(() => {
          formContainer.innerHTML = `
            <div style="text-align: center; padding: 2rem 1rem; color: #ffffff; display: flex; flex-direction: column; align-items: center; justify-content: center;">
              <div style="width: 60px; height: 60px; border-radius: 50%; background-color: var(--color-accent); display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem; box-shadow: var(--shadow-glow-green);">
                <i data-lucide="check" style="width: 32px; height: 32px; color: #ffffff;"></i>
              </div>
              <h4 style="font-family: var(--font-heading); font-size: 1.5rem; margin-bottom: 0.75rem; color: #ffffff;">Gửi thành công!</h4>
              <p style="color: #94a3b8; font-size: 0.95rem; margin-bottom: 1.5rem; line-height: 1.5;">Cảm ơn bạn đã liên hệ. Mình đã nhận được thông tin và sẽ phản hồi sớm nhất qua email của bạn!</p>
              <button class="btn btn-outline" id="reset-form-btn" style="border-color: rgba(255,255,255,0.2); color: #ffffff; font-size: 0.85rem;">
                Gửi tin nhắn khác
              </button>
            </div>
          `;
          lucide.createIcons();
          formContainer.style.opacity = '1';
          formContainer.style.transition = 'opacity 0.3s ease';

          // Re-bind form reset
          document.getElementById('reset-form-btn').addEventListener('click', () => {
            location.reload(); // Quick way to restore original form state
          });
        }, 300);

      }, 1500);
    });
  }

  // ==========================================================================
  // MERMAID DYNAMIC DIAGRAMS DATA & LOGIC (OPTIMIZED)
  // ==========================================================================

  // Project Titles
  const projectTitles = [
    "Tự Động Hóa & Chuẩn Hóa Nhãn Kanban Sản Xuất (TE & IM)",
    "Centralized Master Data Hub (SAP & Google Workspace Cloud)",
    "Hệ Thống Phân Tích & Cảnh Báo Tỷ Lệ Phế Phẩm (IM & TE Scrap Analytics)",
    "Hệ Thống Báo Cáo Điều Hành Sáng Tự Động (Daily SDM Dashboard)",
    "Tối Ưu Hóa Quy Trình Bảo Trì Khuôn & Kim Cắm Lông (Chatbot Realtime)"
  ];

  // Mermaid Codes for each project
  const projectDiagrams = [
    // Project 1
    `graph TD
      A[Sản xuất xưởng TE & IM] -->|Dữ liệu SP| B(Google Sheets WIP Data)
      B -->|Đọc số liệu| C{Google Apps Script}
      C -->|Tính số lượng thẻ| D[Tự động tính BOM & Nhãn]
      D -->|API / Web Bluetooth| E[Zebra Print API]
      E -->|In hàng loạt| F[Nhãn Kanban Cán & Lông]
      
      classDef primary fill:#2563eb,stroke:#1d4ed8,color:#ffffff,font-weight:bold;
      classDef accent fill:#22c55e,stroke:#16a34a,color:#ffffff,font-weight:bold;
      classDef cyan fill:#06b6d4,stroke:#0891b2,color:#ffffff,font-weight:bold;
      
      class C primary;
      class D,F accent;
      class E cyan;`,

    // Project 2
    `graph TD
      A[SAP ERP (Master Data)] -->|Tải dữ liệu tự động| B(Python ETL Pipeline)
      B -->|Làm sạch & Load| C[(Google BigQuery Storage)]
      C -->|Đồng bộ realtime| D(Google Sheets Cloud)
      D -->|Custom Lookup API| E{Custom Lookup API}
      E -->|Realtime Query| F[BOM Validation Realtime]
      
      classDef primary fill:#2563eb,stroke:#1d4ed8,color:#ffffff,font-weight:bold;
      classDef accent fill:#22c55e,stroke:#16a34a,color:#ffffff,font-weight:bold;
      classDef cyan fill:#06b6d4,stroke:#0891b2,color:#ffffff,font-weight:bold;
      
      class B,E primary;
      class C,D cyan;
      class F accent;`,

    // Project 3
    `graph TD
      A[IM & TE Output Logs] -->|Kết nối máy| C{SQL Join & Pandas Clean}
      B[Chi tiết lỗi ép/cắm/mài] -->|Báo cáo lỗi| C
      C -->|Phân tầng dữ liệu| D[(Pandas Scrap Analytics)]
      D -->|Trực quan hóa xu hướng| E[Looker Scrap Board]
      E -->|Phát hiện lỗi nhanh| F[Khắc phục sự cố máy cắm lông/ép]
      
      classDef primary fill:#2563eb,stroke:#1d4ed8,color:#ffffff,font-weight:bold;
      classDef accent fill:#22c55e,stroke:#16a34a,color:#ffffff,font-weight:bold;
      classDef cyan fill:#06b6d4,stroke:#0891b2,color:#ffffff,font-weight:bold;
      
      class C,D primary;
      class E cyan;
      class F accent;`,

    // Project 4
    `graph TD
      A[Bảo trì EQP & Downtime] -->|Form nhập/Sheet| E[Data Pipeline 9:45 AM]
      B[Chất lượng QA Tuft Test] -->|Form nhập/Sheet| E
      C[An toàn EHS Shopfloor] -->|Form nhập/Sheet| E
      D[Sản lượng Tufting/Injection] -->|Form nhập/Sheet| E
      E -->|Gom dữ liệu trước 9:45| F[(Central DB / SSOT)]
      F -->|Bộ lọc thông minh| G[Looker Daily SDM Dashboard]
      G -->|Họp giao ban 10:00| H[Hành động tối ưu OEE trong họp 10h]
      
      classDef primary fill:#2563eb,stroke:#1d4ed8,color:#ffffff,font-weight:bold;
      classDef accent fill:#22c55e,stroke:#16a34a,color:#ffffff,font-weight:bold;
      classDef cyan fill:#06b6d4,stroke:#0891b2,color:#ffffff,font-weight:bold;
      
      class E primary;
      class F,G cyan;
      class H accent;`,

    // Project 5
    `graph TD
      A[Kế hoạch Bảo trì khuôn/kim] -->|Cập nhật Sheets| B(Trigger Sự kiện Sheets)
      B -->|Apps Script check| C{Apps Script Kiểm tra hạn bảo trì}
      C -->|Gửi API| D[Telegram/Google Chat Bot]
      D -->|Thông báo realtime| E[Giảm 15% Unplanned Downtime xưởng IM/TE]
      
      classDef primary fill:#2563eb,stroke:#1d4ed8,color:#ffffff,font-weight:bold;
      classDef accent fill:#22c55e,stroke:#16a34a,color:#ffffff,font-weight:bold;
      classDef cyan fill:#06b6d4,stroke:#0891b2,color:#ffffff,font-weight:bold;
      
      class C primary;
      class D cyan;
      class E accent;`
  ];

  const modal = document.getElementById('diagram-modal');
  const modalTitle = document.getElementById('modal-title');
  const mermaidContainer = document.getElementById('mermaid-container');
  const closeButtons = [
    document.getElementById('modal-close'),
    document.getElementById('modal-close-btn')
  ];
  const diagramTriggers = document.querySelectorAll('.show-diagram');

  // Function to render Mermaid graph inside the modal (Sử dụng Async/Await và Try-Catch)
  const renderProjectDiagram = async (projectIndex) => {
    if (typeof mermaid === 'undefined') {
      mermaidContainer.innerHTML = `<p style="color:#ef4444; padding: 2rem; text-align: center; font-weight: bold;">Thư viện Mermaid.js chưa tải xong. Vui lòng kiểm tra kết nối mạng.</p>`;
      return;
    }

    // Hiển thị trạng thái Loading
    mermaidContainer.innerHTML = `
      <div style="text-align: center; color: var(--color-text-light); padding: 3rem; display: flex; flex-direction: column; align-items: center;">
        <i data-lucide="loader-2" class="animate-spin" style="width: 36px; height: 36px; margin-bottom: 1rem; color: var(--color-primary);"></i>
        <p style="font-weight: 500;">Đang dựng sơ đồ kiến trúc dữ liệu...</p>
      </div>`;
    lucide.createIcons();

    const diagramText = projectDiagrams[projectIndex];
    // Tạo ID độc nhất cho mỗi lần render để tránh lỗi bộ nhớ đệm của Mermaid
    const uniqueId = `mermaid-render-${projectIndex}-${Date.now()}`;

    try {
      // Đợi Mermaid dịch mã và trả về chuỗi SVG
      const { svg } = await mermaid.render(uniqueId, diagramText);
      mermaidContainer.innerHTML = svg;
    } catch (err) {
      console.error("Mermaid Render Error:", err);
      // Xử lý khi có lỗi cú pháp để modal không bị trắng/đơ
      mermaidContainer.innerHTML = `
        <div style="padding: 1.5rem; text-align: left; background-color: #fef2f2; border-radius: 8px; border: 1px solid #fecaca; width: 100%; max-width: 600px; margin: 0 auto;">
          <p style="font-weight:bold; margin-bottom:0.5rem; color: #b91c1c;">Lỗi kết xuất sơ đồ Mermaid.js</p>
          <p style="font-size:0.85rem; color:#991b1b; margin-bottom:1rem;">Trình duyệt không thể dịch mã sơ đồ. Dưới đây là kiến trúc dạng văn bản thô:</p>
          <pre style="text-align: left; padding: 1rem; background-color:#1e293b; color:#f8fafc; border-radius: 4px; overflow-x: auto; font-family:monospace; font-size:0.85rem; max-height:250px;">${diagramText}</pre>
        </div>
      `;
    }
  };

  // Open modal handler
  diagramTriggers.forEach(button => {
    button.addEventListener('click', () => {
      const projectIdx = parseInt(button.getAttribute('data-project'), 10);
      modalTitle.textContent = `Sơ đồ kiến trúc: ${projectTitles[projectIdx]}`;

      // Gọi hàm render bất đồng bộ
      renderProjectDiagram(projectIdx);

      // Show modal
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden'; // Khóa cuộn trang nền
    });
  });

  // Close modal handler
  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // Mở lại cuộn trang nền

    // Xóa nội dung container sau khi modal đóng (chờ animation kết thúc)
    setTimeout(() => {
      mermaidContainer.innerHTML = '';
    }, 300);
  };

  closeButtons.forEach(btn => {
    if (btn) btn.addEventListener('click', closeModal);
  });

  // Close modal when clicking on background backdrop
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });

    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });
  }

});