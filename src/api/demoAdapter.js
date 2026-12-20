// Demo Mode Axios Adapter for frontend-only hosting (e.g. Vercel CV demo).
// Enabled ONLY when REACT_APP_DEMO_MODE === 'true'.
// When running locally with the Spring Boot microservices backend, this adapter is inactive.

const STORAGE_KEY = 'bookstore_demo_state_v1';

const svgCover = (title, author, bg1, bg2, accent = '#d4af37') => {
  const safeTitle = String(title).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const safeAuthor = String(author).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const words = safeTitle.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > 16) {
      lines.push(line.trim());
      line = w;
    } else {
      line = (line + ' ' + w).trim();
    }
  }
  if (line.trim()) lines.push(line.trim());
  const titleSvg = lines
    .slice(0, 4)
    .map(
      (l, i) =>
        `<text x="150" y="${155 + i * 32}" font-family="Georgia, serif" font-size="23" font-weight="bold" fill="#fdfaf2" text-anchor="middle">${l}</text>`
    )
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="420" viewBox="0 0 300 420">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="300" height="420" fill="url(#g)" rx="6"/>
    <rect x="18" y="18" width="264" height="384" fill="none" stroke="${accent}" stroke-width="1.6" stroke-opacity="0.7" rx="4"/>
    <rect x="26" y="26" width="248" height="368" fill="none" stroke="${accent}" stroke-width="0.6" stroke-opacity="0.4" rx="2"/>
    <circle cx="150" cy="82" r="22" fill="none" stroke="${accent}" stroke-width="1.5"/>
    <text x="150" y="88" font-family="Georgia, serif" font-size="18" fill="${accent}" text-anchor="middle">✦</text>
    ${titleSvg}
    <line x1="90" y1="312" x2="210" y2="312" stroke="${accent}" stroke-width="1.2" stroke-opacity="0.8"/>
    <text x="150" y="346" font-family="Arial, sans-serif" font-size="13" letter-spacing="1.2" fill="${accent}" text-anchor="middle">${safeAuthor.toUpperCase()}</text>
    <text x="150" y="378" font-family="Georgia, serif" font-size="10" fill="#cbd5e1" fill-opacity="0.75" text-anchor="middle">BOOKSTORE LUXURY EDITION</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const svgBanner = (eyebrow, heading, sub, bg1, bg2) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="440" viewBox="0 0 1280 440">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="440" fill="url(#bg)"/>
    <circle cx="1060" cy="220" r="240" fill="#d4af37" fill-opacity="0.08"/>
    <circle cx="1060" cy="220" r="170" fill="none" stroke="#d4af37" stroke-opacity="0.28" stroke-width="1.5"/>
    <text x="1060" y="238" font-family="Georgia, serif" font-size="88" fill="#d4af37" fill-opacity="0.22" text-anchor="middle">📚</text>
    <text x="90" y="140" font-family="Arial, sans-serif" font-size="15" letter-spacing="4" fill="#d4af37" font-weight="bold">${eyebrow}</text>
    <text x="90" y="218" font-family="Georgia, serif" font-size="52" fill="#f8fafc" font-weight="bold">${heading}</text>
    <text x="90" y="274" font-family="Arial, sans-serif" font-size="22" fill="#cbd5e1">${sub}</text>
    <rect x="90" y="316" width="210" height="46" rx="23" fill="#d4af37"/>
    <text x="195" y="345" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#0f172a" text-anchor="middle">Khám phá ngay</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const nowIso = () => new Date().toISOString();

const createSeedState = () => {
  const categories = [
    { id: 1, name: 'Văn học', description: 'Tiểu thuyết, truyện ngắn kinh điển và hiện đại' },
    { id: 2, name: 'Kinh tế - Kỹ năng', description: 'Sách tư duy, quản trị và phát triển bản thân' },
    { id: 3, name: 'Công nghệ', description: 'Lập trình, kiến trúc hệ thống và AI' },
    { id: 4, name: 'Thiếu nhi', description: 'Truyện tranh, sách giáo dục cho trẻ em' },
  ];

  const brands = [
    { id: 1, name: 'NXB Trẻ' },
    { id: 2, name: 'NXB Kim Đồng' },
    { id: 3, name: 'NXB Nhã Nam' },
    { id: 4, name: 'NXB Thế Giới' },
  ];

  const products = [
    {
      id: 1,
      name: 'Nhà Giả Kim',
      author: 'Paulo Coelho',
      price: 98000,
      salePrice: 79000,
      discountPercent: 19,
      stock: 42,
      soldCount: 1280,
      ratingAvg: 4.9,
      ratingCount: 312,
      sku: '978-604-1-18920-1',
      categoryId: 1,
      categoryName: 'Văn học',
      brandId: 3,
      brandName: 'NXB Nhã Nam',
      publicationYear: 2023,
      pages: 228,
      language: 'Tiếng Việt',
      coverType: 'Bìa mềm',
      ageGroup: 'Người lớn',
      description: 'Tác phẩm kinh điển về hành trình theo đuổi ước mơ và lắng nghe trái tim của cậu bé chăn cừu Santiago.',
      imageUrl: svgCover('Nhà Giả Kim', 'Paulo Coelho', '#10213d', '#1e3a5f'),
    },
    {
      id: 2,
      name: 'Clean Code',
      author: 'Robert C. Martin',
      price: 360000,
      salePrice: 299000,
      discountPercent: 17,
      stock: 18,
      soldCount: 645,
      ratingAvg: 4.8,
      ratingCount: 190,
      sku: '978-0-13-235088-4',
      categoryId: 3,
      categoryName: 'Công nghệ',
      brandId: 4,
      brandName: 'NXB Thế Giới',
      publicationYear: 2024,
      pages: 464,
      language: 'Tiếng Việt',
      coverType: 'Bìa cứng',
      ageGroup: 'Người lớn',
      description: 'Cẩm nang viết mã sạch, dễ đọc và dễ bảo trì dành cho mọi lập trình viên chuyên nghiệp.',
      imageUrl: svgCover('Clean Code', 'Robert C. Martin', '#0b192c', '#1b4353', '#60a5fa'),
    },
    {
      id: 3,
      name: 'Tư Duy Nhanh Và Chậm',
      author: 'Daniel Kahneman',
      price: 269000,
      salePrice: 215000,
      discountPercent: 20,
      stock: 25,
      soldCount: 890,
      ratingAvg: 4.8,
      ratingCount: 245,
      sku: '978-604-9-22140-5',
      categoryId: 2,
      categoryName: 'Kinh tế - Kỹ năng',
      brandId: 4,
      brandName: 'NXB Thế Giới',
      publicationYear: 2023,
      pages: 612,
      language: 'Tiếng Việt',
      coverType: 'Bìa cứng',
      ageGroup: 'Người lớn',
      description: 'Khám phá hai hệ thống tư duy định hình cách con người phán đoán và ra quyết định trong cuộc sống.',
      imageUrl: svgCover('Tư Duy Nhanh Và Chậm', 'Daniel Kahneman', '#2b192e', '#4a2545', '#f5c542'),
    },
    {
      id: 4,
      name: 'Thiết Kế Hệ Thống Microservices',
      author: 'Sam Newman',
      price: 390000,
      salePrice: null,
      discountPercent: 0,
      stock: 14,
      soldCount: 412,
      ratingAvg: 4.9,
      ratingCount: 108,
      sku: '978-1-49-203402-5',
      categoryId: 3,
      categoryName: 'Công nghệ',
      brandId: 1,
      brandName: 'NXB Trẻ',
      publicationYear: 2025,
      pages: 580,
      language: 'Tiếng Việt',
      coverType: 'Bìa cứng',
      ageGroup: 'Người lớn',
      description: 'Kiến trúc Microservices thực chiến với Spring Boot, API Gateway, Service Discovery, Redis và Kafka.',
      imageUrl: svgCover('Microservices Architecture', 'Sam Newman', '#0f172a', '#312e81', '#fbbf24'),
    },
    {
      id: 5,
      name: 'Đắc Nhân Tâm',
      author: 'Dale Carnegie',
      price: 115000,
      salePrice: 89000,
      discountPercent: 23,
      stock: 60,
      soldCount: 2150,
      ratingAvg: 4.7,
      ratingCount: 540,
      sku: '978-604-1-10022-8',
      categoryId: 2,
      categoryName: 'Kinh tế - Kỹ năng',
      brandId: 1,
      brandName: 'NXB Trẻ',
      publicationYear: 2022,
      pages: 320,
      language: 'Tiếng Việt',
      coverType: 'Bìa mềm',
      ageGroup: 'Người lớn',
      description: 'Nghệ thuật thu phục lòng người và giao tiếp hiệu quả giúp bạn thành công trong công việc lẫn cuộc sống.',
      imageUrl: svgCover('Đắc Nhân Tâm', 'Dale Carnegie', '#1e293b', '#334155', '#e2c275'),
    },
    {
      id: 6,
      name: 'Hoàng Tử Bé',
      author: 'Antoine de Saint-Exupéry',
      price: 75000,
      salePrice: 60000,
      discountPercent: 20,
      stock: 34,
      soldCount: 980,
      ratingAvg: 4.9,
      ratingCount: 410,
      sku: '978-604-2-19402-3',
      categoryId: 4,
      categoryName: 'Thiếu nhi',
      brandId: 2,
      brandName: 'NXB Kim Đồng',
      publicationYear: 2024,
      pages: 112,
      language: 'Tiếng Việt',
      coverType: 'Đặc biệt',
      ageGroup: '7-12 tuổi',
      description: 'Câu chuyện sâu sắc về tình bạn, tình yêu và những điều giản dị mà mắt thường không thể nhìn thấy.',
      imageUrl: svgCover('Hoàng Tử Bé', 'Saint-Exupéry', '#132a4a', '#234e70', '#fde047'),
    },
    {
      id: 7,
      name: 'Dế Mèn Phiêu Lưu Ký',
      author: 'Tô Hoài',
      price: 85000,
      salePrice: null,
      discountPercent: 0,
      stock: 28,
      soldCount: 730,
      ratingAvg: 4.8,
      ratingCount: 220,
      sku: '978-604-2-08123-7',
      categoryId: 4,
      categoryName: 'Thiếu nhi',
      brandId: 2,
      brandName: 'NXB Kim Đồng',
      publicationYear: 2023,
      pages: 144,
      language: 'Tiếng Việt',
      coverType: 'Bìa cứng',
      ageGroup: '7-12 tuổi',
      description: 'Hành trình trưởng thành đầy thú vị và giàu ý nghĩa của chú Dế Mèn trong nền văn học thiếu nhi Việt Nam.',
      imageUrl: svgCover('Dế Mèn Phiêu Lưu Ký', 'Tô Hoài', '#14362d', '#245849', '#eab308'),
    },
    {
      id: 8,
      name: 'Atomic Habits',
      author: 'James Clear',
      price: 189000,
      salePrice: 149000,
      discountPercent: 21,
      stock: 50,
      soldCount: 1520,
      ratingAvg: 4.9,
      ratingCount: 380,
      sku: '978-604-8-92014-6',
      categoryId: 2,
      categoryName: 'Kinh tế - Kỹ năng',
      brandId: 4,
      brandName: 'NXB Thế Giới',
      publicationYear: 2024,
      pages: 340,
      language: 'Tiếng Việt',
      coverType: 'Bìa mềm',
      ageGroup: 'Người lớn',
      description: 'Phương pháp đơn giản nhưng hiệu quả để xây dựng thói quen tốt và loại bỏ thói quen xấu mỗi ngày.',
      imageUrl: svgCover('Atomic Habits', 'James Clear', '#111827', '#1f2937', '#f59e0b'),
    },
    {
      id: 9,
      name: 'Rừng Na Uy',
      author: 'Haruki Murakami',
      price: 145000,
      salePrice: 120000,
      discountPercent: 17,
      stock: 22,
      soldCount: 840,
      ratingAvg: 4.6,
      ratingCount: 205,
      sku: '978-604-5-01928-4',
      categoryId: 1,
      categoryName: 'Văn học',
      brandId: 3,
      brandName: 'NXB Nhã Nam',
      publicationYear: 2023,
      pages: 532,
      language: 'Tiếng Việt',
      coverType: 'Bìa mềm',
      ageGroup: 'Người lớn',
      description: 'Tiểu thuyết lãng mạn và trầm lắng của Murakami về tuổi trẻ, mất mát và hành trình đi tìm bản thân.',
      imageUrl: svgCover('Rừng Na Uy', 'Haruki Murakami', '#1b263b', '#415a77', '#d4af37'),
    },
    {
      id: 10,
      name: 'Cây Cam Ngọt Của Tôi',
      author: 'José Mauro de Vasconcelos',
      price: 108000,
      salePrice: 88000,
      discountPercent: 19,
      stock: 31,
      soldCount: 1120,
      ratingAvg: 4.9,
      ratingCount: 410,
      sku: '978-604-5-88213-2',
      categoryId: 1,
      categoryName: 'Văn học',
      brandId: 3,
      brandName: 'NXB Nhã Nam',
      publicationYear: 2024,
      pages: 244,
      language: 'Tiếng Việt',
      coverType: 'Bìa mềm',
      ageGroup: '13-17 tuổi',
      description: 'Câu chuyện cảm động về cậu bé Zezé thông minh, giàu trí tưởng tượng nhưng thiếu vắng tình thương.',
      imageUrl: svgCover('Cây Cam Ngọt Của Tôi', 'Vasconcelos', '#3b1f2b', '#5e2b3e', '#fbbf24'),
    },
    {
      id: 11,
      name: 'Thiết Kế Ứng Dụng Dữ Liệu Lớn',
      author: 'Martin Kleppmann',
      price: 450000,
      salePrice: 389000,
      discountPercent: 14,
      stock: 0,
      soldCount: 390,
      ratingAvg: 5.0,
      ratingCount: 95,
      sku: '978-1-44-937332-0',
      categoryId: 3,
      categoryName: 'Công nghệ',
      brandId: 4,
      brandName: 'NXB Thế Giới',
      publicationYear: 2025,
      pages: 616,
      language: 'Tiếng Việt',
      coverType: 'Bìa cứng',
      ageGroup: 'Người lớn',
      description: 'Nền tảng chuyên sâu về tính tin cậy, khả năng mở rộng và bảo trì cho hệ thống phân tán hiện đại.',
      imageUrl: svgCover('Data-Intensive Applications', 'Martin Kleppmann', '#0c1a2e', '#1d3557', '#d4af37'),
    },
    {
      id: 12,
      name: 'Bắt Trẻ Đồng Xanh',
      author: 'J.D. Salinger',
      price: 99000,
      salePrice: null,
      discountPercent: 0,
      stock: 19,
      soldCount: 510,
      ratingAvg: 4.5,
      ratingCount: 132,
      sku: '978-604-5-66712-9',
      categoryId: 1,
      categoryName: 'Văn học',
      brandId: 3,
      brandName: 'NXB Nhã Nam',
      publicationYear: 2022,
      pages: 292,
      language: 'Tiếng Việt',
      coverType: 'Bìa mềm',
      ageGroup: '13-17 tuổi',
      description: 'Biểu tượng văn học Mỹ về tuổi nổi loạn và khát vọng giữ lại sự trong trẻo giữa thế giới người lớn.',
      imageUrl: svgCover('Bắt Trẻ Đồng Xanh', 'J.D. Salinger', '#1f2933', '#3e4c59', '#e2c275'),
    },
  ];

  const banners = [
    {
      id: 1,
      title: 'Bộ Sưu Tập Sách Kinh Điển 2026',
      linkUrl: '/san-pham',
      active: true,
      displayOrder: 1,
      imageUrl: svgBanner('BOOKSTORE LUXURY COLLECTION', 'Tuyển Tập Sách Chọn Lọc', 'Ưu đãi đến 23% cho các đầu sách bán chạy nhất tháng', '#0b192c', '#1e3a5f'),
    },
    {
      id: 2,
      title: 'Tủ Sách Công Nghệ & Microservices',
      linkUrl: '/san-pham?categoryId=3',
      active: true,
      displayOrder: 2,
      imageUrl: svgBanner('DEVELOPER SHELF', 'Kiến Trúc Hệ Thống & Clean Code', 'Nền tảng vững chắc cho kỹ sư phần mềm hiện đại', '#0f172a', '#312e81'),
    },
    {
      id: 3,
      title: 'Góc Đọc Sách & Cảm Hứng',
      linkUrl: '/goc-doc-sach',
      active: true,
      displayOrder: 3,
      imageUrl: svgBanner('READING CORNER', 'Không Gian Văn Hóa Đọc', 'Khám phá bài viết review sách sâu sắc từ cộng đồng', '#1b263b', '#334155'),
    },
  ];

  const posts = [
    {
      id: 1,
      slug: '5-cuon-sach-kien-truc-phan-mem-nen-doc',
      title: '5 cuốn sách kiến trúc phần mềm nên đọc năm 2026',
      summary: 'Từ Clean Code đến Microservices và hệ thống phân tán, đây là lộ trình đọc hiệu quả cho lập trình viên backend.',
      content: 'Kiến trúc phần mềm là nền móng giúp sản phẩm mở rộng bền vững. Trong bài viết này, chúng tôi điểm qua 5 đầu sách quan trọng gồm Clean Code, Designing Data-Intensive Applications, Building Microservices và hơn thế nữa.',
      author: 'Khắc Triệu',
      published: true,
      coverImageUrl: svgCover('5 Sách Kiến Trúc', 'Khắc Triệu', '#0f172a', '#1e3a8a'),
      createdAt: '2026-12-10T08:00:00Z',
    },
    {
      id: 2,
      slug: 'nghe-thuat-xay-dung-thoi-quen-doc-sach',
      title: 'Nghệ thuật xây dựng thói quen đọc sách 20 phút mỗi ngày',
      summary: 'Áp dụng nguyên lý từ Atomic Habits để duy trì niềm vui đọc sách bền bỉ mà không áp lực.',
      content: 'Bạn không cần đọc cả trăm trang mỗi tối. Chỉ cần bắt đầu với 20 phút cố định sau bữa tối và chọn cuốn sách thực sự khơi gợi tò mò, thói quen đọc sẽ tự nhiên hình thành.',
      author: 'Ban Biên Tập',
      published: true,
      coverImageUrl: svgCover('Thói Quen Đọc Sách', 'Atomic Habits', '#14362d', '#1e3a5f'),
      createdAt: '2026-12-14T10:30:00Z',
    },
    {
      id: 3,
      slug: 'cam-nhan-nha-gia-kim',
      title: 'Cảm nhận "Nhà Giả Kim": Khi cả vũ trụ cùng hợp lực',
      summary: 'Hành trình xuyên sa mạc của Santiago gợi nhắc mỗi chúng ta về giá trị của trải nghiệm và lòng can đảm.',
      content: 'Mỗi lần đọc lại Nhà Giả Kim ở một độ tuổi khác nhau, người đọc lại tìm thấy một tầng ý nghĩa mới về ước mơ, nỗi sợ thất bại và sự bình yên trong hiện tại.',
      author: 'Minh Anh',
      published: true,
      coverImageUrl: svgCover('Nhà Giả Kim', 'Cảm Nhận Sách', '#2b192e', '#4a2545'),
      createdAt: '2026-12-18T14:15:00Z',
    },
  ];

  const reviews = {
    1: [
      { id: 1, productId: 1, userId: 2, username: 'minhanh', rating: 5, comment: 'Sách đẹp, giấy tốt, đọc rất cuốn!', createdAt: '2026-12-01T09:00:00Z' },
    ],
    2: [
      { id: 2, productId: 2, userId: 1, username: 'admin', rating: 5, comment: 'Cuốn sách gối đầu giường của mọi dev.', createdAt: '2026-12-05T11:20:00Z' },
    ],
  };

  const users = [
    { id: 1, username: 'admin', email: 'admin@bookstore.demo', fullName: 'Quản Trị Viên Demo', role: 'ADMIN', phone: '0901234567', address: 'TP. Hồ Chí Minh', createdAt: '2026-11-01T08:00:00Z' },
    { id: 2, username: 'demo', email: 'demo@bookstore.demo', fullName: 'Khách Hàng Demo', role: 'USER', phone: '0987654321', address: 'Hà Nội', createdAt: '2026-11-15T09:30:00Z' },
  ];

  const orders = [
    {
      id: 1001,
      userId: 2,
      receiverName: 'Khách Hàng Demo',
      receiverPhone: '0987654321',
      shippingAddress: '123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
      paymentMethod: 'COD',
      status: 'DELIVERED',
      totalAmount: 378000,
      createdAt: '2026-12-12T10:00:00Z',
      items: [
        { productId: 1, productName: 'Nhà Giả Kim', quantity: 1, price: 79000 },
        { productId: 2, productName: 'Clean Code', quantity: 1, price: 299000 },
      ],
    },
    {
      id: 1002,
      userId: 2,
      receiverName: 'Khách Hàng Demo',
      receiverPhone: '0987654321',
      shippingAddress: '123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
      paymentMethod: 'ONLINE',
      status: 'CONFIRMED',
      totalAmount: 390000,
      createdAt: '2026-12-19T15:30:00Z',
      items: [
        { productId: 4, productName: 'Thiết Kế Hệ Thống Microservices', quantity: 1, price: 390000 },
      ],
    },
  ];

  const contacts = [
    {
      id: 1,
      name: 'Nguyễn Văn An',
      email: 'an.nguyen@example.com',
      phone: '0912345678',
      subject: 'Hỏi về đơn hàng sỉ',
      message: 'Cửa hàng có hỗ trợ chiết khấu khi mua số lượng lớn cho thư viện công ty không?',
      status: 'NEW',
      createdAt: nowIso(),
    },
  ];

  return {
    categories,
    brands,
    products,
    banners,
    posts,
    reviews,
    users,
    orders,
    contacts,
    cart: { items: [], totalAmount: 0, totalItems: 0 },
  };
};

const loadState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  const seed = createSeedState();
  saveState(seed);
  return seed;
};

const saveState = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
};

const parseBody = (data) => {
  if (!data) return {};
  if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch {
      return {};
    }
  }
  return data;
};

const recalcCart = (cart) => {
  cart.totalItems = cart.items.reduce((s, i) => s + i.quantity, 0);
  cart.totalAmount = cart.items.reduce((s, i) => s + i.price * i.quantity, 0);
  return cart;
};

const getCurrentUser = (state) => {
  try {
    const u = JSON.parse(localStorage.getItem('user') || 'null');
    if (!u) return null;
    return state.users.find((x) => x.id === u.userId) || u;
  } catch {
    return null;
  }
};

const makeResponse = (config, data, status = 200) => ({
  data,
  status,
  statusText: status >= 200 && status < 300 ? 'OK' : 'Error',
  headers: { 'content-type': 'application/json' },
  config,
});

export const demoAdapter = async (config) => {
  const state = loadState();
  const method = (config.method || 'get').toLowerCase();
  const rawUrl = (config.url || '').split('?')[0];
  const url = rawUrl.startsWith('/') ? rawUrl : `/${rawUrl}`;
  const params = new URLSearchParams((config.url || '').split('?')[1] || '');
  if (config.params) {
    Object.entries(config.params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') params.set(k, String(v));
    });
  }
  const body = parseBody(config.data);

  // Small delay so loading states feel natural
  await new Promise((r) => setTimeout(r, 80));

  // --- AUTH & USERS ---
  if (url === '/users/login' && method === 'post') {
    const username = (body.username || 'demo').trim();
    let user = state.users.find((u) => u.username === username);
    if (!user) {
      user = {
        id: Date.now(),
        username,
        email: `${username}@bookstore.demo`,
        fullName: username,
        role: username.toLowerCase() === 'admin' ? 'ADMIN' : 'USER',
        phone: '',
        address: '',
        createdAt: nowIso(),
      };
      state.users.push(user);
      saveState(state);
    }
    return makeResponse(config, {
      accessToken: `demo-jwt-token-${user.id}`,
      userId: user.id,
      username: user.username,
      role: user.role,
    });
  }

  if (url === '/users/register' && method === 'post') {
    const username = (body.username || `user${Date.now()}`).trim();
    const user = {
      id: Date.now(),
      username,
      email: body.email || `${username}@bookstore.demo`,
      fullName: body.fullName || username,
      role: 'USER',
      phone: body.phone || '',
      address: body.address || '',
      createdAt: nowIso(),
    };
    state.users.push(user);
    saveState(state);
    return makeResponse(config, {
      accessToken: `demo-jwt-token-${user.id}`,
      userId: user.id,
      username: user.username,
      role: user.role,
    });
  }

  if (url === '/users/profile' && method === 'get') {
    const current = getCurrentUser(state) || state.users[1];
    return makeResponse(config, current);
  }

  if (url === '/users/profile' && method === 'put') {
    const current = getCurrentUser(state);
    if (current) {
      Object.assign(current, body);
      saveState(state);
    }
    return makeResponse(config, current);
  }

  if (url === '/users' && method === 'get') {
    return makeResponse(config, state.users);
  }

  if (url.startsWith('/users/') && method === 'delete') {
    const id = Number(url.split('/')[2]);
    state.users = state.users.filter((u) => u.id !== id);
    saveState(state);
    return makeResponse(config, { success: true });
  }

  // --- PRODUCTS ---
  if (url === '/products/bestsellers' && method === 'get') {
    const list = [...state.products].sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0)).slice(0, 8);
    return makeResponse(config, list);
  }
  if (url === '/products/new-arrivals' && method === 'get') {
    const list = [...state.products].sort((a, b) => (b.publicationYear || 0) - (a.publicationYear || 0) || b.id - a.id).slice(0, 8);
    return makeResponse(config, list);
  }
  if (url === '/products/top-rated' && method === 'get') {
    const list = [...state.products].sort((a, b) => (b.ratingAvg || 0) - (a.ratingAvg || 0)).slice(0, 8);
    return makeResponse(config, list);
  }
  if (url === '/products/on-sale' && method === 'get') {
    const list = state.products.filter((p) => p.discountPercent > 0 && p.salePrice != null);
    return makeResponse(config, list);
  }

  if (url === '/products/search' && method === 'get') {
    let list = [...state.products];
    const kw = (params.get('keyword') || '').trim().toLowerCase();
    if (kw) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(kw) ||
          (p.author || '').toLowerCase().includes(kw) ||
          (p.categoryName || '').toLowerCase().includes(kw)
      );
    }
    const categoryId = params.get('categoryId');
    if (categoryId) list = list.filter((p) => String(p.categoryId) === categoryId);
    const brandId = params.get('brandId');
    if (brandId) list = list.filter((p) => String(p.brandId) === brandId);
    const minPrice = params.get('minPrice');
    if (minPrice) list = list.filter((p) => (p.salePrice ?? p.price) >= Number(minPrice));
    const maxPrice = params.get('maxPrice');
    if (maxPrice) list = list.filter((p) => (p.salePrice ?? p.price) <= Number(maxPrice));
    const minRating = params.get('minRating');
    if (minRating) list = list.filter((p) => (p.ratingAvg || 0) >= Number(minRating));
    const ageGroup = params.get('ageGroup');
    if (ageGroup) list = list.filter((p) => p.ageGroup === ageGroup);
    const coverType = params.get('coverType');
    if (coverType) list = list.filter((p) => p.coverType === coverType);

    const sort = params.get('sort') || 'newest';
    if (sort === 'bestseller') list.sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0));
    else if (sort === 'priceAsc') list.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
    else if (sort === 'priceDesc') list.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
    else if (sort === 'ratingDesc') list.sort((a, b) => (b.ratingAvg || 0) - (a.ratingAvg || 0));
    else list.sort((a, b) => b.id - a.id);

    const page = Number(params.get('page') || 0);
    const size = Number(params.get('size') || 12);
    const totalElements = list.length;
    const totalPages = Math.max(1, Math.ceil(totalElements / size));
    const content = list.slice(page * size, (page + 1) * size);
    return makeResponse(config, { content, page, size, totalElements, totalPages });
  }

  // Reviews
  const reviewMatch = url.match(/^\/products\/(\d+)\/reviews(?:\/(\d+))?$/);
  if (reviewMatch) {
    const productId = Number(reviewMatch[1]);
    const reviewId = reviewMatch[2] ? Number(reviewMatch[2]) : null;
    if (!state.reviews[productId]) state.reviews[productId] = [];
    if (method === 'get') {
      return makeResponse(config, state.reviews[productId]);
    }
    if (method === 'post') {
      const current = getCurrentUser(state) || { id: 2, username: body.username || 'demo' };
      const rev = {
        id: Date.now(),
        productId,
        userId: current.id || current.userId,
        username: body.username || current.username,
        rating: Number(body.rating || 5),
        comment: body.comment || '',
        createdAt: nowIso(),
      };
      state.reviews[productId].unshift(rev);
      const p = state.products.find((x) => x.id === productId);
      if (p) {
        const list = state.reviews[productId];
        p.ratingCount = list.length;
        p.ratingAvg = list.reduce((s, r) => s + r.rating, 0) / list.length;
      }
      saveState(state);
      return makeResponse(config, rev, 201);
    }
    if (method === 'delete' && reviewId) {
      state.reviews[productId] = state.reviews[productId].filter((r) => r.id !== reviewId);
      saveState(state);
      return makeResponse(config, { success: true });
    }
  }

  if (url === '/products' && method === 'get') {
    return makeResponse(config, state.products);
  }
  if (url === '/products' && method === 'post') {
    const cat = state.categories.find((c) => c.id === Number(body.categoryId));
    const br = state.brands.find((b) => b.id === Number(body.brandId));
    const created = {
      id: Date.now(),
      ...body,
      categoryName: cat?.name || '',
      brandName: br?.name || '',
      imageUrl: body.imageUrl || svgCover(body.name || 'Sách Mới', body.author || 'Tác giả', '#10213d', '#1e3a5f'),
    };
    state.products.unshift(created);
    saveState(state);
    return makeResponse(config, created, 201);
  }
  const prodMatch = url.match(/^\/products\/(\d+)$/);
  if (prodMatch) {
    const id = Number(prodMatch[1]);
    if (method === 'get') {
      const p = state.products.find((x) => x.id === id);
      return makeResponse(config, p || null, p ? 200 : 404);
    }
    if (method === 'put') {
      const idx = state.products.findIndex((x) => x.id === id);
      if (idx >= 0) {
        const cat = state.categories.find((c) => c.id === Number(body.categoryId));
        const br = state.brands.find((b) => b.id === Number(body.brandId));
        state.products[idx] = {
          ...state.products[idx],
          ...body,
          categoryName: cat?.name || state.products[idx].categoryName,
          brandName: br?.name || state.products[idx].brandName,
        };
        saveState(state);
        return makeResponse(config, state.products[idx]);
      }
      return makeResponse(config, { message: 'Not found' }, 404);
    }
    if (method === 'delete') {
      state.products = state.products.filter((x) => x.id !== id);
      saveState(state);
      return makeResponse(config, { success: true });
    }
  }

  // --- CATEGORIES ---
  if (url === '/categories' && method === 'get') return makeResponse(config, state.categories);
  if (url === '/categories' && method === 'post') {
    const item = { id: Date.now(), ...body };
    state.categories.push(item);
    saveState(state);
    return makeResponse(config, item, 201);
  }
  if (url.startsWith('/categories/')) {
    const id = Number(url.split('/')[2]);
    if (method === 'put') {
      const idx = state.categories.findIndex((c) => c.id === id);
      if (idx >= 0) state.categories[idx] = { ...state.categories[idx], ...body };
      saveState(state);
      return makeResponse(config, state.categories[idx]);
    }
    if (method === 'delete') {
      state.categories = state.categories.filter((c) => c.id !== id);
      saveState(state);
      return makeResponse(config, { success: true });
    }
  }

  // --- BRANDS ---
  if (url === '/brands' && method === 'get') return makeResponse(config, state.brands);
  if (url === '/brands' && method === 'post') {
    const item = { id: Date.now(), ...body };
    state.brands.push(item);
    saveState(state);
    return makeResponse(config, item, 201);
  }
  if (url.startsWith('/brands/')) {
    const id = Number(url.split('/')[2]);
    if (method === 'put') {
      const idx = state.brands.findIndex((b) => b.id === id);
      if (idx >= 0) state.brands[idx] = { ...state.brands[idx], ...body };
      saveState(state);
      return makeResponse(config, state.brands[idx]);
    }
    if (method === 'delete') {
      state.brands = state.brands.filter((b) => b.id !== id);
      saveState(state);
      return makeResponse(config, { success: true });
    }
  }

  // --- CART ---
  if (url === '/cart' && method === 'get') {
    return makeResponse(config, recalcCart(state.cart));
  }
  if (url === '/cart/add' && method === 'post') {
    const p = state.products.find((x) => x.id === Number(body.productId));
    if (p) {
      const existing = state.cart.items.find((i) => i.productId === p.id);
      const qty = Number(body.quantity || 1);
      if (existing) {
        existing.quantity += qty;
      } else {
        state.cart.items.push({
          productId: p.id,
          name: p.name,
          author: p.author,
          price: p.salePrice ?? p.price,
          imageUrl: p.imageUrl,
          quantity: qty,
        });
      }
      recalcCart(state.cart);
      saveState(state);
    }
    return makeResponse(config, state.cart);
  }
  if (url === '/cart/update' && method === 'put') {
    const item = state.cart.items.find((i) => i.productId === Number(body.productId));
    const qty = Number(body.quantity || 0);
    if (item) {
      if (qty <= 0) {
        state.cart.items = state.cart.items.filter((i) => i.productId !== item.productId);
      } else {
        item.quantity = qty;
      }
      recalcCart(state.cart);
      saveState(state);
    }
    return makeResponse(config, state.cart);
  }
  if (url.startsWith('/cart/remove/') && method === 'delete') {
    const id = Number(url.split('/')[3]);
    state.cart.items = state.cart.items.filter((i) => i.productId !== id);
    recalcCart(state.cart);
    saveState(state);
    return makeResponse(config, state.cart);
  }
  if (url === '/cart/clear' && method === 'delete') {
    state.cart = { items: [], totalAmount: 0, totalItems: 0 };
    saveState(state);
    return makeResponse(config, state.cart);
  }

  // --- ORDERS ---
  if (url === '/orders' && method === 'get') {
    const all = params.get('all') === 'true';
    const current = getCurrentUser(state);
    if (all || current?.role === 'ADMIN') return makeResponse(config, state.orders);
    const uid = current?.id || current?.userId;
    return makeResponse(config, state.orders.filter((o) => o.userId === uid));
  }
  if (url === '/orders' && method === 'post') {
    const current = getCurrentUser(state);
    const orderItems = (body.items || []).map((i) => {
      const p = state.products.find((x) => x.id === Number(i.productId));
      return {
        productId: i.productId,
        productName: p?.name || `Sản phẩm #${i.productId}`,
        quantity: i.quantity,
        price: p ? p.salePrice ?? p.price : 0,
      };
    });
    const order = {
      id: 1000 + state.orders.length + 1,
      userId: current?.id || current?.userId || 2,
      receiverName: body.receiverName,
      receiverPhone: body.receiverPhone,
      shippingAddress: body.shippingAddress,
      paymentMethod: body.paymentMethod || 'COD',
      status: 'PENDING',
      totalAmount: orderItems.reduce((s, i) => s + i.price * i.quantity, 0),
      createdAt: nowIso(),
      items: orderItems,
    };
    state.orders.unshift(order);
    saveState(state);
    return makeResponse(config, order, 201);
  }
  if (url === '/orders/status' && method === 'put') {
    const orderId = Number(params.get('orderId'));
    const o = state.orders.find((x) => x.id === orderId);
    if (o) {
      o.status = body.status;
      saveState(state);
    }
    return makeResponse(config, o || null);
  }
  const orderCancelMatch = url.match(/^\/orders\/(\d+)\/cancel$/);
  if (orderCancelMatch && method === 'put') {
    const id = Number(orderCancelMatch[1]);
    const o = state.orders.find((x) => x.id === id);
    if (o) {
      o.status = 'CANCELLED';
      saveState(state);
    }
    return makeResponse(config, o || null);
  }
  const orderMatch = url.match(/^\/orders\/(\d+)$/);
  if (orderMatch && method === 'get') {
    const id = Number(orderMatch[1]);
    return makeResponse(config, state.orders.find((x) => x.id === id) || null);
  }

  // --- BANNERS ---
  if (url === '/banners' && method === 'get') {
    return makeResponse(config, state.banners.filter((b) => b.active !== false));
  }
  if (url === '/banners/admin' && method === 'get') {
    return makeResponse(config, state.banners);
  }
  if (url === '/banners' && method === 'post') {
    const item = { id: Date.now(), active: true, ...body };
    state.banners.push(item);
    saveState(state);
    return makeResponse(config, item, 201);
  }
  if (url.startsWith('/banners/')) {
    const id = Number(url.split('/')[2]);
    if (method === 'get') return makeResponse(config, state.banners.find((b) => b.id === id) || null);
    if (method === 'put') {
      const idx = state.banners.findIndex((b) => b.id === id);
      if (idx >= 0) state.banners[idx] = { ...state.banners[idx], ...body };
      saveState(state);
      return makeResponse(config, state.banners[idx]);
    }
    if (method === 'delete') {
      state.banners = state.banners.filter((b) => b.id !== id);
      saveState(state);
      return makeResponse(config, { success: true });
    }
  }

  // --- POSTS ---
  if (url === '/posts' && method === 'get') {
    return makeResponse(config, state.posts.filter((p) => p.published !== false));
  }
  if (url === '/posts/admin' && method === 'get') {
    return makeResponse(config, state.posts);
  }
  if (url.startsWith('/posts/slug/') && method === 'get') {
    const slug = url.replace('/posts/slug/', '');
    return makeResponse(config, state.posts.find((p) => p.slug === slug || String(p.id) === slug) || null);
  }
  if (url === '/posts' && method === 'post') {
    const item = { id: Date.now(), createdAt: nowIso(), published: true, ...body };
    state.posts.unshift(item);
    saveState(state);
    return makeResponse(config, item, 201);
  }
  if (url.startsWith('/posts/')) {
    const id = Number(url.split('/')[2]);
    if (method === 'get') return makeResponse(config, state.posts.find((p) => p.id === id) || null);
    if (method === 'put') {
      const idx = state.posts.findIndex((p) => p.id === id);
      if (idx >= 0) state.posts[idx] = { ...state.posts[idx], ...body };
      saveState(state);
      return makeResponse(config, state.posts[idx]);
    }
    if (method === 'delete') {
      state.posts = state.posts.filter((p) => p.id !== id);
      saveState(state);
      return makeResponse(config, { success: true });
    }
  }

  // --- CONTACTS ---
  if (url === '/contacts' && method === 'get') return makeResponse(config, state.contacts);
  if (url === '/contacts' && method === 'post') {
    const item = { id: Date.now(), status: 'NEW', createdAt: nowIso(), ...body };
    state.contacts.unshift(item);
    saveState(state);
    return makeResponse(config, item, 201);
  }
  if (url.match(/^\/contacts\/\d+\/status$/) && method === 'put') {
    const id = Number(url.split('/')[2]);
    const c = state.contacts.find((x) => x.id === id);
    if (c) {
      c.status = body.status;
      saveState(state);
    }
    return makeResponse(config, c || null);
  }
  if (url.match(/^\/contacts\/\d+$/) && method === 'delete') {
    const id = Number(url.split('/')[2]);
    state.contacts = state.contacts.filter((x) => x.id !== id);
    saveState(state);
    return makeResponse(config, { success: true });
  }

  return makeResponse(config, { message: `Demo endpoint not mocked: ${method.toUpperCase()} ${url}` }, 404);
};
