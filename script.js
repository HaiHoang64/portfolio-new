// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // CENTRALIZED PROJECTS DATA (SINGLE SOURCE OF TRUTH)
  // Chỉ cần chỉnh sửa text và sơ đồ tại đây, giao diện sẽ tự động cập nhật
  // ==========================================================================
  const PROJECTS_DATA = [
    {
      id: 0,
      title: "Hệ Thống Tự Động Hóa & Chuẩn Hóa Nhãn Kiểm Soát WIP Kanban (Xưởng Ép Nhựa IM & Cắm Lông TE)",
      tags: ["Google Apps Script", "Zebra Web API", "Smart Manufacturing", "WIP Control"],
      previewNodes: [
        { name: "IM & TE Shopfloor", class: "" },
        { name: "Zebra Print Engine", class: "green" },
        { name: "Standard Kanban Label", class: "cyan" }
      ],
      problem: "Quy trình ghi thẻ nhãn Kanban thủ công tại xưởng Cắm lông (TE - 40 máy cắm) và xưởng Ép nhựa cán (IM - 100 máy ép) tiêu tốn thời gian lớn. Công đoạn TE (~25,000 pcs/máy/ca = 25 thẻ/máy) và IM (~20,000 pcs/máy/ca = 20 thẻ/máy) yêu cầu ghi tay vội gây chữ xấu, khó đọc, dễ sai sót thông tin Bundle, mã C, số lượng, số Lô (Batch) ở công đoạn luân chuyển WIP sau.",
      action: "Thiết kế ứng dụng tự động hóa tính toán nhu cầu nguyên vật liệu và lệnh in mã vạch Kanban hàng loạt, kết nối trực tiếp với thiết bị in Zebra thông qua API dựa trên sản lượng thực tế xuất xưởng.",
      impact: "Tiết kiệm 15-20 giây cho mỗi lượt tạo thẻ, triệt tiêu 100% lỗi đọc sai chữ viết tay, đẩy nhanh tốc độ bàn giao WIP giữa công đoạn Ép nhựa cán bàn chải (IM) sang Cắm lông đầu bàn chải (TE).",
      mermaid: `graph TD
        A[IM & TE Machine Output] -->|Dữ liệu Sản lượng ca| B(Google Workspace WIP Matrix)
        B -->|Đọc số liệu & Tính toán số thẻ| C{Google Apps Script Core}
        C -->|Payload JSON| D[Zebra Web API Engine]
        D -->|In hàng loạt Realtime| E[Nhãn Kanban Chuẩn Hóa]
        E -->|Quét Mã Vạch Luân Chuyển| F[Xưởng Cắm Lông TE tiếp nhận]
        
        classDef primary fill:#2563eb,stroke:#1d4ed8,color:#ffffff,font-weight:bold;
        classDef accent fill:#22c55e,stroke:#16a34a,color:#ffffff,font-weight:bold;
        classDef cyan fill:#06b6d4,stroke:#0891b2,color:#ffffff,font-weight:bold;
        
        class C primary; class E,F accent; class D cyan;`
    },
    {
      id: 1,
      title: "Centralized Master Data Hub & Google Workspace Cloud Automation (SAP ERP Integration)",
      tags: ["SAP Data Extraction", "Python", "Google Apps Script", "Cloud Data Hub"],
      previewNodes: [
        { name: "SAP ERP Core", class: "" },
        { name: "Automated Data Extractor", class: "cyan" },
        { name: "Cross-Dept App Suite", class: "green" }
      ],
      problem: "Các phòng ban phải tải thủ công hàng ngày các tệp dữ liệu Master Data dung lượng lớn từ SAP như MM60 (Giá vật tư/Mã C), ZMNU (Định mức BOM), LA (Hao hụt cho phép), MCHB (Thông tin Lô/Batch), MAKT (Tên sản phẩm), MLGN (Quy cách đóng gói/thùng/xe). Việc này làm tốn dung lượng ổ cứng cục bộ và phân mảnh dữ liệu kiểm tra.",
      action: "Xây dựng hệ thống tự động hóa trích xuất và đồng bộ dữ liệu tập trung từ SAP về đám mây Cloud. Phát triển các hàm Custom API Lookup bằng Google Apps Script để phân phối dữ liệu realtime đến các file điều hành.",
      impact: "Loại bỏ hoàn toàn việc tải file Excel/CSV thủ công, giải phóng dung lượng lưu trữ, tạo ra 'Nguồn sự thật duy nhất' (SSOT) giúp tăng tốc độ tự động hóa quy trình kiểm tra và thiết lập dữ liệu cho tất cả phòng ban.",
      mermaid: `graph TD
        A[SAP ERP: MM60, ZMNU, LA, MCHB, MAKT, MLGN] -->|Tự động trích xuất định kỳ| B(Python ETL Script)
        B -->|Làm sạch & Đồng bộ cấu trúc| C[(Centralized Data Cloud)]
        C -->|Phân phối dữ liệu realtime| D(Google Workspace SSOT Hub)
        D -->|Hàm Custom Lookup API| E{Quy trình các phòng ban}
        E -->|Tự động hóa 100%| F[Báo cáo & Tạo dữ liệu tự động]
        
        classDef primary fill:#2563eb,stroke:#1d4ed8,color:#ffffff,font-weight:bold;
        classDef accent fill:#22c55e,stroke:#16a34a,color:#ffffff,font-weight:bold;
        classDef cyan fill:#06b6d4,stroke:#0891b2,color:#ffffff,font-weight:bold;
        
        class B primary; class C,D cyan; class F accent;`
    },
    {
      id: 2,
      title: "Hệ Thống Phân Tích Dữ Liệu Tích Hợp Sản Lượng & Phế Phẩm Nhà Máy (IM & TE Scrap Analytics Engine)",
      tags: ["Python (Pandas)", "SQL (Data Join)", "Scrap Optimization", "Root Cause Analysis"],
      previewNodes: [
        { name: "Output & Scrap Logs", class: "" },
        { name: "Pandas Consolidation", class: "green" },
        { name: "Looker Interactive Board", class: "cyan" }
      ],
      problem: "Dữ liệu sản lượng báo cáo riêng lẻ theo máy, bó (bundle), mã C; trong khi dữ liệu phế phẩm (Scrap) lại báo theo chi tiết mã lỗi (như lỗi thiếu liệu cán, lỗi tuột lông đầu bàn chải). Việc thiếu liên kết khiến giám sát xưởng không thể theo dõi tỷ lệ phế phẩm chính xác theo thời gian thực để hành động kịp thời.",
      action: "Sử dụng Python (Pandas) kết hợp truy vấn SQL để làm sạch, cấu trúc và Join hai nguồn dữ liệu phân mảng. Phân tầng dữ liệu thông minh theo: Ca -> Ngày -> Cụm Máy -> Mã Lỗi Chi Tiết, trực quan hóa xu hướng lên Looker Studio.",
      impact: "Cung cấp cái nhìn toàn diện về tỷ lệ lỗi theo Tuần/Tháng, giúp đội ngũ sản xuất phát hiện ngay các vấn đề lỗi dai dẳng hoặc sự cố mới phát sinh trên từng máy cắm lông/ép nhựa để đưa ra giải pháp khắc phục ngay lập tức, giảm thiểu tối đa hao hụt nguyên vật liệu.",
      mermaid: `graph TD
        A[Sản lượng: Máy/Bundle/Mã C] -->|Kết nối luồng| C{SQL Engine & Pandas Analytics}
        B[Phế phẩm: Chi tiết lỗi Ép nhựa/Cắm lông] -->|Kết nối luồng| C
        C -->|Xử lý phân tầng dữ liệu| D[(Consolidated Scrap DB)]
        D -->|Cập nhật tự động| E[Looker Studio Analytics Dashboard]
        E -->|Phát hiện điểm nghẽn| F[Hành động khắc phục lỗi tại xưởng]
        
        classDef primary fill:#2563eb,stroke:#1d4ed8,color:#ffffff,font-weight:bold;
        classDef accent fill:#22c55e,stroke:#16a34a,color:#ffffff,font-weight:bold;
        classDef cyan fill:#06b6d4,stroke:#0891b2,color:#ffffff,font-weight:bold;
        
        class C,D primary; class E cyan; class F accent;`
    },
    {
      id: 3,
      title: "Hệ Thống Tự Động Hóa Báo Cáo Điều Hành Sáng Nhà Máy (Automated Shopfloor Daily Management - Daily SDM 10AM)",
      tags: ["Data Pipeline", "OEE Metrics", "Shopfloor Management", "Looker Studio"],
      previewNodes: [
        { name: "Multi-Dept Silos", class: "" },
        { name: "Daily SDM Pipeline", class: "cyan" },
        { name: "Interactive Dashboard", class: "green" }
      ],
      problem: "Cuộc họp giao ban Daily SDM lúc 10h sáng hàng ngày yêu cầu số liệu tổng hợp phức tạp từ nhiều bộ phận: Bảo trì thiết bị, Chất lượng QA (Lỗi không phù hợp NC, phản hồi khách hàng), An toàn EHS (Hành vi/Sự cố không an toàn), và Sản xuất (Sản lượng Output, chỉ số Hiệu suất AU - UPDT - PDT - TPut). Việc làm báo cáo thủ công gây chậm trễ và dễ sai sót.",
      action: "Thiết kế Data Pipeline tự động thu thập và xử lý tập trung dữ liệu từ tất cả các khối phòng ban trước giờ họp. Thiết lập Dashboard tương tác tích hợp bộ lọc động theo Ngày, Khu Vực Xưởng và Nhóm Thiết Bị.",
      impact: "Tự động hóa hoàn toàn quy trình làm báo cáo họp sáng, đảm bảo dữ liệu luôn sẵn sàng theo thời gian thực; cho phép Ban giám đốc và các Trưởng bộ phận phân tích xu hướng, khoanh vùng Top Issues và các tổn thất (Losses) để ra quyết định điều hành chính xác.",
      mermaid: `graph TD
        A[Bảo trì & Thiết bị] -->|Giao thức Form/Sheet| E[Daily SDM Pipeline 9:45 AM]
        B[Chất lượng QA & An toàn EHS] -->|Giao thức Form/Sheet| E
        C[Sản xuất: AU, UPDT, PDT, TPut] -->|Giao thức Form/Sheet| E
        E -->|Xử lý & Tổng hợp dữ liệu| F[(Central SDM Data Warehouse)]
        F -->|Render dữ liệu| G[Looker Studio Dynamic Dashboard]
        G -->|Họp giao ban điều hành 10:00| H[Đưa ra quyết định hành động tối ưu OEE]
        
        classDef primary fill:#2563eb,stroke:#1d4ed8,color:#ffffff,font-weight:bold;
        classDef accent fill:#22c55e,stroke:#16a34a,color:#ffffff,font-weight:bold;
        classDef cyan fill:#06b6d4,stroke:#0891b2,color:#ffffff,font-weight:bold;
        
        class E primary; class F,G cyan; class H accent;`
    },
    {
      id: 4,
      title: "Tối Ưu Hóa Công Cụ Làm Việc Nội Bộ & Hệ Thống Cảnh Báo Chủ Động (Event-Driven Chatbot Alerts)",
      tags: ["Advanced Formulas", "Google Apps Script", "Chatbot Automation", "Workflow Optimization"],
      previewNodes: [
        { name: "Heavy Manual Sheets", class: "" },
        { name: "Advanced Array Engine", class: "green" },
        { name: "Instant Chatbot Trigger", class: "cyan" }
      ],
      problem: "Các file quản lý theo dõi vận hành nội bộ của team sản xuất và bảo trì sử dụng công thức cũ, không tối ưu, khiến file bị nặng, xử lý chậm. Việc theo dõi tiến độ công việc hoặc thời hạn hoàn thành phụ thuộc vào kiểm tra thủ công, dễ bỏ sót thông tin quan trọng.",
      action: "Tái cấu trúc và tối ưu hóa toàn bộ bảng tính bằng các hàm mảng hiện đại bậc cao (QUERY, FILTER, MAP, LET, SUMIFS, XLOOKUP). Viết tập lệnh Google Apps Script để thiết lập các trình kích hoạt (Triggers) theo thời gian và sự kiện, tự động gửi cảnh báo qua Email và Hệ thống Chatbot.",
      impact: "Tăng tốc độ xử lý file rõ rệt, thông tin tiến độ hoặc các đầu việc cần hoàn thành được đẩy tức thời đến đội ngũ phụ trách (Realtime Alerts), giúp tăng tính chủ động và thúc đẩy tiến độ xử lý công việc ngay lập tức.",
      mermaid: `graph TD
        A[Quy trình vận hành nội bộ] -->|Nhập dữ liệu tối ưu| B(Bảng tính cấu trúc mảng MAP/LET/QUERY)
        B -->|Kích hoạt sự kiện/Thời gian| C{Google Apps Script Monitoring}
        C -->|Xử lý điều kiện cảnh báo| D[Webhook API Triggers]
        D -->|Gửi thông báo tức thời| E[Hệ thống Chatbot / Email Alerts]
        E -->|Tiếp nhận nhanh chóng| F[Thực thi hành động ngay tại xưởng]
        
        classDef primary fill:#2563eb,stroke:#1d4ed8,color:#ffffff,font-weight:bold;
        classDef accent fill:#22c55e,stroke:#16a34a,color:#ffffff,font-weight:bold;
        classDef cyan fill:#06b6d4,stroke:#0891b2,color:#ffffff,font-weight:bold;
        
        class C primary; class D,E cyan; class F accent;`
    }
  ];

  // ==========================================================================
  // DYNAMICALLY RENDER PROJECTS TO HTML (Kiến trúc SSOT)
  // ==========================================================================
  const projectsListContainer = document.getElementById('projects-list');

  const renderProjects = () => {
    if (!projectsListContainer) return;
    
    projectsListContainer.innerHTML = PROJECTS_DATA.map(project => {
      // Tạo HTML cho các Node sơ đồ nhỏ bên góc trái card
      const nodesHtml = project.previewNodes.map(node => `
        <div class="flow-node ${node.class}">${node.name}</div>
        ${node === project.previewNodes[project.previewNodes.length - 1] ? '' : '<div class="flow-arrow"><i data-lucide="arrow-down" style="width: 14px; height: 14px;"></i></div>'}
      `).join('');

      // Tạo HTML cho các thẻ Tags công nghệ
      const tagsHtml = project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('');

      return `
        <article class="project-card">
          <div class="project-image-side">
            <div class="diagram-preview">
              ${nodesHtml}
            </div>
          </div>
          <div class="project-info-side">
            <div class="project-tags">
              ${tagsHtml}
            </div>
            <h3 class="project-title">${project.title}</h3>
            <div class="project-star">
              <div class="star-section">
                <div class="star-label problem">Problem</div>
                <div class="star-content">${project.problem}</div>
              </div>
              <div class="star-section">
                <div class="star-label action">Action</div>
                <div class="star-content">${project.action}</div>
              </div>
              <div class="star-section">
                <div class="star-label impact">Impact</div>
                <div class="star-content impact">${project.impact}</div>
              </div>
            </div>
            <div class="project-actions">
              <button class="btn btn-primary show-diagram" data-project="${project.id}">
                <i data-lucide="git-branch"></i> Xem sơ đồ kiến trúc
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Re-render Lucide icons cho các phần tử vừa tạo động bằng JS
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  };

  // Gọi hàm vẽ danh sách dự án ra giao diện
  renderProjects();

  // ==========================================================================
  // INITIALIZE THIRD PARTY LIBS
  // ==========================================================================
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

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
  }

  // ==========================================================================
  // SCROLL EFFECTS & ACTIVE LINKS
  // ==========================================================================
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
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
      const icon = menuToggle.querySelector('i');
      if (icon) {
        const isMenuOpen = navLinksContainer.classList.contains('open');
        icon.setAttribute('data-lucide', isMenuOpen ? 'x' : 'menu');
        lucide.createIcons();
      }
    });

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
  // CONTACT FORM VALIDATION WITH REAL WEB3FORMS FETCH
  // ==========================================================================
  const contactForm = document.getElementById('contact-form');
  const formContainer = document.querySelector('.contact-form-container');

  if (contactForm && formContainer) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i data-lucide="loader-2" class="animate-spin"></i> Đang gửi...`;
      lucide.createIcons();

      try {
        const formData = new FormData(contactForm);
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });

        const data = await response.json();

        if (data.success) {
          formContainer.style.opacity = '0';
          setTimeout(() => {
            formContainer.innerHTML = `
              <div style="text-align: center; padding: 2rem 1rem; color: #ffffff; display: flex; flex-direction: column; align-items: center; justify-content: center;">
                <div style="width: 60px; height: 60px; border-radius: 50%; background-color: var(--color-accent); display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem; box-shadow: var(--shadow-glow-green);">
                  <i data-lucide="check" style="width: 32px; height: 32px; color: #ffffff;"></i>
                </div>
                <h4 style="font-family: var(--font-heading); font-size: 1.5rem; margin-bottom: 0.75rem; color: #ffffff;">Gửi thành công!</h4>
                <p style="color: #94a3b8; font-size: 0.95rem; margin-bottom: 1.5rem; line-height: 1.5;">Cảm ơn bạn. Mình đã nhận được thông tin liên hệ và sẽ phản hồi sớm nhất qua email!</p>
                <button class="btn btn-outline" id="reset-form-btn" style="border-color: rgba(255,255,255,0.2); color: #ffffff; font-size: 0.85rem;">
                  Gửi tin nhắn khác
                </button>
              </div>
            `;
            lucide.createIcons();
            formContainer.style.opacity = '1';
            formContainer.style.transition = 'opacity 0.3s ease';

            document.getElementById('reset-form-btn').addEventListener('click', () => {
              location.reload();
            });
          }, 300);
        } else {
          throw new Error(data.message || 'Lỗi từ API Server');
        }
      } catch (error) {
        console.error('Form submission error:', error);
        alert('Có lỗi xảy ra trong quá trình kết nối API. Vui lòng thử lại sau!');
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        lucide.createIcons();
      }
    });
  }

  // ==========================================================================
  // MERMAID DYNAMIC DIAGRAMS RENDERING LOGIC
  // ==========================================================================
  const modal = document.getElementById('diagram-modal');
  const modalTitle = document.getElementById('modal-title');
  const mermaidContainer = document.getElementById('mermaid-container');
  const closeButtons = [
    document.getElementById('modal-close'),
    document.getElementById('modal-close-btn')
  ];

  const renderProjectDiagram = async (projectIndex) => {
    if (typeof mermaid === 'undefined') {
      mermaidContainer.innerHTML = `<p style="color:#ef4444; padding: 2rem; text-align: center; font-weight: bold;">Thư viện Mermaid.js chưa tải xong. Vui lòng kiểm tra kết nối mạng.</p>`;
      return;
    }

    mermaidContainer.innerHTML = `
      <div style="text-align: center; color: var(--color-text-light); padding: 3rem; display: flex; flex-direction: column; align-items: center;">
        <i data-lucide="loader-2" class="animate-spin" style="width: 36px; height: 36px; margin-bottom: 1rem; color: var(--color-primary);"></i>
        <p style="font-weight: 500;">Đang dựng sơ đồ kiến trúc dữ liệu sản xuất...</p>
      </div>`;
    lucide.createIcons();

    const targetProject = PROJECTS_DATA.find(p => p.id === projectIndex);
    if (!targetProject) return;

    const diagramText = targetProject.mermaid;
    const uniqueId = `mermaid-render-${projectIndex}-${Date.now()}`;

    try {
      const { svg } = await mermaid.render(uniqueId, diagramText);
      mermaidContainer.innerHTML = svg;
    } catch (err) {
      console.error("Mermaid Render Error:", err);
      mermaidContainer.innerHTML = `
        <div style="padding: 1.5rem; text-align: left; background-color: #fef2f2; border-radius: 8px; border: 1px solid #fecaca; width: 100%; max-width: 600px; margin: 0 auto;">
          <p style="font-weight:bold; margin-bottom:0.5rem; color: #b91c1c;">Lỗi kết xuất sơ đồ Mermaid.js</p>
          <p style="font-size:0.85rem; color:#991b1b; margin-bottom:1rem;">Trình duyệt không thể dịch mã sơ đồ trực quan. Dưới đây là kiến trúc dạng văn bản thô:</p>
          <pre style="text-align: left; padding: 1rem; background-color:#1e293b; color:#f8fafc; border-radius: 4px; overflow-x: auto; font-family:monospace; font-size:0.85rem; max-height:250px;">${diagramText}</pre>
        </div>
      `;
    }
  };

  // Sử dụng Event Delegation để lắng nghe sự kiện click từ các nút được sinh động bằng JS
  document.body.addEventListener('click', (e) => {
    const triggerButton = e.target.closest('.show-diagram');
    if (!triggerButton) return;

    const projectIdx = parseInt(triggerButton.getAttribute('data-project'), 10);
    const targetProject = PROJECTS_DATA.find(p => p.id === projectIdx);
    
    if (targetProject) {
      modalTitle.textContent = `Kiến Trúc Luồng: ${targetProject.title}`;
      renderProjectDiagram(projectIdx);
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  });

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => {
      mermaidContainer.innerHTML = '';
    }, 300);
  };

  closeButtons.forEach(btn => {
    if (btn) btn.addEventListener('click', closeModal);
  });

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
  }
});