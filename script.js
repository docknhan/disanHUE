tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        hue: {
                            purple: '#4A2545',      // Tím Huế trầm hoàng cung
                            purpleLight: '#683461', // Tím Huế sáng
                            purpleDark: '#2D142A',  // Tím đậm sâu
                            gold: '#C59B27',        // Vàng đồng cung đình
                            goldLight: '#E5C158',   // Vàng kim nhạt
                            cream: '#FAF7F2',       // Nền kem giấy dó
                            sand: '#F2ECE1',        // Nền cát ấm
                            ink: '#2C1E16',         // Chữ nâu than cổ điển
                            red: '#A62626',         // Đỏ son triều Nguyễn
                            shopee: '#EE4D2D'       // Cam đỏ điểm nhấn thanh toán
                        }
                    },
                    fontFamily: {
                        sans: ['"Be Vietnam Pro"', 'sans-serif'],
                        serif: ['"Playfair Display"', 'serif'],
                    },
                    boxShadow: {
                        'imperial': '0 10px 30px -5px rgba(74, 37, 69, 0.16)',
                        'gold': '0 4px 20px -2px rgba(197, 155, 39, 0.35)',
                    }
                }
            }
        }

// 1. BANNER DI SẢN HUẾ LÀM ĐIỂM NHẤN THỊ GIÁC
        const heroSlides = [
            {
                badge: "Di Sản Văn Hóa Thế Giới UNESCO",
                title: "Tinh Hoa Quà Biếu Hoàng Cung Huế",
                subtitle: "Gói trọn hương vị Tiến Vua từ Đại Nội Kinh Thành",
                desc: "Tuyển chọn những thức quà bánh kẹo, mứt sen Hồ Tịnh Tâm, trà cung đình và thủ công mỹ nghệ tinh xảo bậc nhất đất Thần Kinh.",
                image: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1600&q=85",
                ctaText: "Khám Phá Gian Hàng",
                ctaAction: "applyShopFilter('all', true)"
            },
            {
                badge: "Ẩm Thực Cung Đình & Dân Gian",
                title: "Hương Vị Đặc Sản Xứ Huế Chính Gốc",
                subtitle: "Mè xửng Thiên Hương • Mắm tôm chua Cô Ri • Bánh ép Thuận An",
                desc: "Chế biến thủ công theo bí quyết gia truyền trăm năm, đóng gói hộp quà sang trọng sẵn sàng giao hỏa tốc toàn quốc.",
                image: "https://images.unsplash.com/photo-1509030450996-dd1a26dda07a?auto=format&fit=crop&w=1600&q=85",
                ctaText: "Mua Đặc Sản Đồ Ăn",
                ctaAction: "applyShopFilter('do-an', true)"
            },
            {
                badge: "Tinh Hoa Làng Nghề Cố Đô",
                title: "Nghệ Thuật Trúc Chỉ, Nón Bài Thơ & Hoa Thanh Tiên",
                subtitle: "Lưu giữ hồn cốt văn hóa Cố đô trong từng tác phẩm",
                desc: "Quà lưu niệm và đồ trang trí chế tác tỉ mỉ bởi các nghệ nhân làng nghề truyền thống Huế.",
                image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1600&q=85",
                ctaText: "Xem Đồ Trang Trí & Lưu Niệm",
                ctaAction: "applyShopFilter('do-trang-tri', true)"
            }
        ];

        // 2. DỮ LIỆU SẢN PHẨM THUẦN THƯƠNG MẠI ĐIỆN TỬ (24 SẢN PHẨM — 8 MÓN MỖI DANH MỤC, KÈM 3 ẢNH & PHÂN LOẠI HÀNG)
        const products = [
            // ==================== DANH MỤC 1: ĐỒ ĂN (8 SẢN PHẨM) ====================
            {
                id: "keo-me-xung",
                name: "Kẹo Mè Xửng Thiên Hương Loại Đặc Biệt",
                category: "do-an",
                subCategory: "Bánh & Mứt Tiến Vua",
                variants: ["Hộp quà 500g", "Túi truyền thống 250g", "Combo 2 hộp 500g"],
                price: 65000,
                soldCount: 0,
                isBestSeller: true,
                isPromo: false,
                image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1548848221-0c2e497ed557?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Kẹo mè xửng dẻo thơm quyện vị mạch nha thanh ngọt, mè rang vàng ươm và đậu phộng giòn bùi đóng hộp quà sang trọng."
            },
            {
                id: "mut-hat-sen",
                name: "Mứt Hạt Sen Hồ Tịnh Tâm Sấy Dẻo",
                category: "do-an",
                subCategory: "Bánh & Mứt Tiến Vua",
                variants: ["Hộp 300g", "Hộp 500g", "Hộp thiếc cao cấp 500g"],
                price: 135000,
                soldCount: 0,
                isBestSeller: true,
                isPromo: false,
                image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Hạt sen trắng hồ Tịnh Tâm bở tơi, sên đường phèn thủ công giữ trọn hương thơm thanh tao chuẩn vị tiến vua."
            },
            {
                id: "banh-trang-ep-kho",
                name: "Bánh Ép Khô Thuận An Đặc Sản Huế",
                category: "do-an",
                subCategory: "Bánh Đặc Sản Xứ Huế",
                variants: ["Combo 20 bánh + ruốc tôm", "Combo 30 bánh + sốt me", "Gói 10 bánh vị thịt trứng"],
                price: 75000,
                soldCount: 0,
                isBestSeller: false,
                isPromo: true,
                image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Bánh ép Huế sấy giòn rụm đậm đà hương vị thịt rim, hành lá và nước chấm mắm ruốc tôm chua cay đặc trưng."
            },
            {
                id: "banh-thuan",
                name: "Bánh Thuẫn Nướng Than Hoa Cố Đô",
                category: "do-an",
                subCategory: "Bánh Đặc Sản Xứ Huế",
                variants: ["Hộp 15 cái thơm bơ trứng", "Hộp 25 cái quà biếu", "Túi 10 cái truyền thống"],
                price: 55000,
                soldCount: 0,
                isBestSeller: false,
                isPromo: false,
                image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Bánh thuẫn truyền thống xốp mềm, vàng ươm thơm ngậy trứng gà ta nướng khuôn đồng trên bếp than hoa."
            },
            {
                id: "mam-tom-chua-co-ri",
                name: "Mắm Tôm Chua Cô Ri Gia Truyền",
                category: "do-an",
                subCategory: "Trà & Đặc Sản Gia Truyền",
                variants: ["Hũ thủy tinh 500g", "Hũ nhựa tiện lợi 500g", "Cặp 2 hũ 500g"],
                price: 85000,
                soldCount: 0,
                isBestSeller: true,
                isPromo: false,
                image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Tôm đất đầm phá Tam Giang ủ chua cùng riềng, tỏi, ớt Huế đỏ au tự nhiên, ăn kèm thịt luộc và rau sống cực kỳ bắt vị."
            },
            {
                id: "tra-cung-dinh",
                name: "Trà Cung Đình Huế Nhất Dạ Đế Vương",
                category: "do-an",
                subCategory: "Trà & Đặc Sản Gia Truyền",
                variants: ["Gói 500g 16 vị thảo mộc", "Hộp túi lọc 20 gói", "Hũ trà hoàng gia 350g"],
                price: 110000,
                soldCount: 0,
                isBestSeller: false,
                isPromo: true,
                image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Thảo mộc 16 vị quý (atiso, cúc hoa, hoài sơn, tim sen, kỷ tử...) giúp thanh nhiệt, an thần và ngủ ngon."
            },
            {
                id: "mut-gung",
                name: "Mứt Gừng Tuần Cay Ấm Truyền Thống",
                category: "do-an",
                subCategory: "Bánh & Mứt Tiến Vua",
                variants: ["Hộp 400g", "Túi 250g", "Hộp quà Tết 500g"],
                price: 60000,
                soldCount: 0,
                isBestSeller: false,
                isPromo: false,
                image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Gừng ngã ba Tuần cay ấm vừa phải, thái lát mỏng vàng ươm tự nhiên áo lớp đường tinh khiết thơm nồng."
            },
            {
                id: "banh-dau-xanh",
                name: "Bánh Đậu Xanh Trái Cây Hoàng Cung",
                category: "do-an",
                subCategory: "Bánh Đặc Sản Xứ Huế",
                variants: ["Hộp 12 viên tạo hình thủ công", "Hộp 24 viên ngự thiện", "Hộp 6 viên dùng thử"],
                price: 95000,
                soldCount: 0,
                isBestSeller: false,
                isPromo: true,
                image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Món bánh tiến vua tinh xảo nặn hình trái cây thủ công tỉ mỉ, nhân đậu xanh đánh nhuyễn mịn ngọt thanh."
            },

            // ==================== DANH MỤC 2: ĐỒ LƯU NIỆM (8 SẢN PHẨM) ====================
            {
                id: "non-la-bai-tho",
                name: "Nón Bài Thơ Tây Hồ Thêu Hoa Sen & Cầu Trường Tiền",
                category: "do-luu-niem",
                subCategory: "Trang Phục & Phụ Kiện Huế",
                variants: ["Thêu Hoa Sen", "Thêu Cầu Trường Tiền", "Khắc thơ Cố Đô"],
                price: 165000,
                soldCount: 0,
                isBestSeller: true,
                isPromo: false,
                image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1509030450996-dd1a26dda07a?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Nón lá chằm tay 16 vành thanh thoát tại làng Tây Hồ, soi dưới ánh nắng hiện lên bóng hoa sen và nhịp cầu Trường Tiền."
            },
            {
                id: "ao-dai-tim-hue",
                name: "Áo Dài Tím Huế Lụa Tơ Tằm Thêu Tay Cao Cấp",
                category: "do-luu-niem",
                subCategory: "Trang Phục & Phụ Kiện Huế",
                variants: ["Size S - Tím Huế", "Size M - Tím Huế", "Size L - Tím Than"],
                price: 890000,
                soldCount: 0,
                isBestSeller: false,
                isPromo: true,
                image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Tà áo dài sắc tím mộng mơ may từ lụa tơ tằm mềm rủ, thêu hoa sen tay tỉ mỉ tôn nét dịu dàng người con gái Huế."
            },
            {
                id: "dau-tram-loc-thuy",
                name: "Dầu Tràm Nguyên Chất Cung Đình Lộc Thủy",
                category: "do-luu-niem",
                subCategory: "Quà Tặng Tinh Dầu & Thổ Cẩm",
                variants: ["Chai 100ml", "Chai 50ml tiện lợi", "Hộp quà 2 chai 100ml"],
                price: 140000,
                soldCount: 0,
                isBestSeller: true,
                isPromo: false,
                image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Chưng cất 100% từ lá tràm gió vùng Phú Lộc, Huế, hàm lượng Cineol cao giúp giữ ấm cơ thể và thư giãn."
            },
            {
                id: "quat-lua-xep-dai-noi",
                name: "Quạt Lụa Xếp Vẽ Tay Phong Cảnh Đại Nội Huế",
                category: "do-luu-niem",
                subCategory: "Trang Phục & Phụ Kiện Huế",
                variants: ["Cảnh Ngọ Môn", "Cảnh Sông Hương - Thiên Mụ", "Họa tiết Hoa Sen Tím"],
                price: 120000,
                soldCount: 0,
                isBestSeller: false,
                isPromo: false,
                image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1509030450996-dd1a26dda07a?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Nan tre già chuốt bóng kết hợp mặt lụa vẽ tay phong cảnh Kinh thành Huế tinh tế, kèm tua rua và hộp gấm."
            },
            {
                id: "khan-lua-to-tam-hue",
                name: "Khăn Lụa Tơ Tằm Nhuộm Thủ Công Họa Tiết Cung Đình",
                category: "do-luu-niem",
                subCategory: "Trang Phục & Phụ Kiện Huế",
                variants: ["Khăn dài 180x75cm - Vàng Đồng", "Khăn dài 180x75cm - Tím Huế", "Khăn vuông 90x90cm"],
                price: 320000,
                soldCount: 0,
                isBestSeller: false,
                isPromo: true,
                image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Chất liệu lụa tơ tằm óng ả nhuộm màu tự nhiên, in hoa văn bát bửu triều Nguyễn sang trọng."
            },
            {
                id: "tui-tho-cam-a-luoi",
                name: "Túi Vải Thổ Cẩm A Lưới Dệt Zèng Truyền Thống",
                category: "do-luu-niem",
                subCategory: "Quà Tặng Tinh Dầu & Thổ Cẩm",
                variants: ["Túi Tote cỡ lớn", "Túi đeo chéo họa tiết Zèng", "Ví cầm tay thổ cẩm"],
                price: 245000,
                soldCount: 0,
                isBestSeller: true,
                isPromo: false,
                image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Di sản dệt Zèng đính hạt cườm thủ công của đồng bào Tà Ôi vùng cao A Lưới, bền chắc và đậm bản sắc."
            },
            {
                id: "moc-khoa-ngo-mon",
                name: "Móc Khóa & Nam Châm Gỗ Khắc Ngọ Môn - Thiên Mụ",
                category: "do-luu-niem",
                subCategory: "Quà Lưu Niệm Biểu Tượng",
                variants: ["Set 3 món hỗn hợp", "Set 3 móc khóa gỗ hương", "Set 3 nam châm tủ lạnh"],
                price: 70000,
                soldCount: 0,
                isBestSeller: false,
                isPromo: false,
                image: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1509030450996-dd1a26dda07a?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Bộ 3 quà lưu niệm gỗ hương khắc laser sắc nét các công trình biểu tượng của Cố đô Huế."
            },
            {
                id: "so-tay-bia-gam-hue",
                name: "Sổ Tay Bìa Vải Gấm Họa Tiết Long Phụng Hoàng Gia",
                category: "do-luu-niem",
                subCategory: "Quà Lưu Niệm Biểu Tượng",
                variants: ["Khổ A5 - Gấm Vàng Hoàng Bào", "Khổ A5 - Gấm Tím Cung Đình", "Khổ A6 bỏ túi"],
                price: 115000,
                soldCount: 0,
                isBestSeller: false,
                isPromo: false,
                image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Sổ tay khâu chỉ thủ công bọc vải gấm dệt hoa văn Long Phụng triều Nguyễn, giấy kem chống lóa cao cấp."
            },

            // ==================== DANH MỤC 3: ĐỒ TRANG TRÍ (8 SẢN PHẨM) ====================
            {
                id: "hoa-giay-thanh-tien",
                name: "Hoa Giấy Thanh Tiên Ngũ Sắc",
                category: "do-trang-tri",
                subCategory: "Hoa Giấy & Tranh Nghệ Thuật",
                variants: ["Bó 10 cành hoa sen & cúc", "Bó 10 cành sen hồng", "Bó 15 cành ngũ sắc"],
                price: 150000,
                soldCount: 0,
                isBestSeller: true,
                isPromo: false,
                image: "https://images.unsplash.com/photo-1555921015-5532091f6026?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1555921015-5532091f6026?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Hoa giấy thủ công hơn 300 năm tuổi làng Thanh Tiên nhuộm màu thảo mộc tự nhiên, bền màu trang trí phòng khách và bàn thờ."
            },
            {
                id: "tranh-theu-xq-co-do",
                name: "Tranh Thêu Tay Nghệ Thuật XQ Cố Đô",
                category: "do-trang-tri",
                subCategory: "Hoa Giấy & Tranh Nghệ Thuật",
                variants: ["Chủ đề Sông Hương (40x60cm)", "Chủ đề Chùa Thiên Mụ (40x60cm)", "Chủ đề Sen Huế (50x70cm)"],
                price: 1450000,
                soldCount: 0,
                isBestSeller: false,
                isPromo: true,
                image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1509030450996-dd1a26dda07a?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Tuyệt tác tranh thêu tay hai mặt trên nền lụa tơ tằm khắc họa vẻ đẹp thơ mộng của dòng Hương Giang xứ Huế."
            },
            {
                id: "den-long-hue",
                name: "Đèn Lồng Khung Tre Lụa Vẽ Hoa Sen Cung Đình",
                category: "do-trang-tri",
                subCategory: "Đèn Lồng & Trúc Chỉ",
                variants: ["Đường kính 35cm - Vàng Lụa", "Đường kính 45cm - Đỏ Son", "Đường kính 35cm - Tím Huế"],
                price: 280000,
                soldCount: 0,
                isBestSeller: true,
                isPromo: false,
                image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1555921015-5532091f6026?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Khung tre uốn cong nghệ thuật bọc lụa tơ tằm vẽ hoa sen cung đình, tỏa ánh sáng vàng ấm áp sang trọng."
            },
            {
                id: "tranh-truc-chi-hue",
                name: "Tranh Trúc Chỉ Nghệ Thuật Độc Bản",
                category: "do-trang-tri",
                subCategory: "Đèn Lồng & Trúc Chỉ",
                variants: ["Đèn ngủ để bàn 30x40cm", "Tranh treo tường Mandala 50x50cm", "Tranh Hoa Sen 40x60cm"],
                price: 980000,
                soldCount: 0,
                isBestSeller: false,
                isPromo: true,
                image: "https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Nghệ thuật giấy tre Trúc Chỉ độc đáo của Huế, khi bật đèn LED xuyên sáng hiện lên chiều sâu hoa văn huyền ảo."
            },
            {
                id: "gom-phuoc-tich",
                name: "Gốm Mỹ Nghệ Phước Tích Bình Hoa Men Tro Củi",
                category: "do-trang-tri",
                subCategory: "Gốm Phước Tích & Đúc Đồng",
                variants: ["Bình cao 28cm - Dáng tỳ bà", "Bình cao 35cm - Dáng hồ lô", "Bình cắm sen 30cm"],
                price: 420000,
                soldCount: 0,
                isBestSeller: true,
                isPromo: false,
                image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1555921015-5532091f6026?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Chế tác từ đất sét làng cổ Phước Tích nung củi truyền thống tạo lớp men hỏa biến mộc mạc, giữ nước tươi hoa lâu."
            },
            {
                id: "tuong-dong-phuong-duc",
                name: "Tượng Đồng Đúc Thủ Công Phường Đúc - Khuê Văn & Ấn Rồng",
                category: "do-trang-tri",
                subCategory: "Gốm Phước Tích & Đúc Đồng",
                variants: ["Ấn Rồng Triều Nguyễn", "Mô hình Khuê Văn Các", "Bộ đôi Ấn Rồng & Khuê Văn"],
                price: 650000,
                soldCount: 0,
                isBestSeller: false,
                isPromo: false,
                image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Đúc đồng đỏ nguyên khối bởi nghệ nhân Phường Đúc Huế với đường nét chạm trổ sắc sảo, sang trọng đặt bàn làm việc."
            },
            {
                id: "manh-tre-thu-phap",
                name: "Mành Tre Vẽ Thư Pháp & Phong Cảnh Kinh Thành Huế",
                category: "do-trang-tri",
                subCategory: "Hoa Giấy & Tranh Nghệ Thuật",
                variants: ["Chữ Tâm & Cảnh Đại Nội", "Chữ Phúc & Sông Hương", "Chữ An & Chùa Thiên Mụ"],
                price: 230000,
                soldCount: 0,
                isBestSeller: false,
                isPromo: true,
                image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Nan tre tự nhiên xử lý chống mối mọt, vẽ tay thủy mặc phong cảnh Kinh thành Huế và nét chữ thư pháp thanh thoát."
            },
            {
                id: "bo-am-tra-men-ran",
                name: "Bộ Ấm Trà Gốm Men Rạn Họa Tiết Rồng Phượng Huế",
                category: "do-trang-tri",
                subCategory: "Gốm Phước Tích & Đúc Đồng",
                variants: ["Bộ 1 ấm 6 chén kèm đĩa", "Bộ đầy đủ kèm khay tre", "Bộ hộp quà Hoàng Gia"],
                price: 760000,
                soldCount: 0,
                isBestSeller: false,
                isPromo: false,
                image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=600&q=80",
                images: [
                    "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=85",
                    "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=85"
                ],
                desc: "Bộ ấm trà gốm men rạn cổ kính vẽ họa tiết Long Phụng triều Nguyễn, giữ nhiệt tốt khi thưởng trà cung đình."
            }
        ];

        // 3. CẤU HÌNH MEGA MENU (SLIDE 3: ĐẦY ĐỦ 24 MÓN TRÊN 3 TAB ĐỒ ĂN / ĐỒ LƯU NIỆM / ĐỒ TRANG TRÍ)
        const megaMenuConfig = {
            "do-an": {
                defaultIllust: {
                    title: "Đặc Sản Ẩm Thực Cố Đô (8 Món)",
                    caption: "Tinh hoa bánh kẹo truyền thống, mứt Tiến Vua, mắm tôm chua và trà cung đình chính gốc Huế.",
                    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80"
                },
                groups: [
                    {
                        groupTitle: "Bánh & Mứt Tiến Vua",
                        groupIllust: {
                            title: "Bánh Kẹo & Mứt Cung Đình Huế",
                            caption: "Mè xửng Thiên Hương, mứt hạt sen Tịnh Tâm, mứt gừng Tuần và bánh đậu xanh trái cây.",
                            image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=80"
                        },
                        items: [
                            { label: "Kẹo Mè Xửng Thiên Hương", productId: "keo-me-xung" },
                            { label: "Mứt Hạt Sen Hồ Tịnh Tâm", productId: "mut-hat-sen" },
                            { label: "Mứt Gừng Tuần Cay Ấm", productId: "mut-gung" },
                            { label: "Bánh Đậu Xanh Trái Cây", productId: "banh-dau-xanh" }
                        ]
                    },
                    {
                        groupTitle: "Bánh Đặc Sản & Trà - Mắm",
                        groupIllust: {
                            title: "Đặc Sản Gia Truyền Xứ Huế",
                            caption: "Bánh ép khô Thuận An, bánh thuẫn nướng than, mắm tôm chua Cô Ri và trà cung đình 16 vị.",
                            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
                        },
                        items: [
                            { label: "Bánh Ép Khô Thuận An", productId: "banh-trang-ep-kho" },
                            { label: "Bánh Thuẫn Nướng Than Hoa", productId: "banh-thuan" },
                            { label: "Mắm Tôm Chua Cô Ri", productId: "mam-tom-chua-co-ri" },
                            { label: "Trà Cung Đình Nhất Dạ Đế Vương", productId: "tra-cung-dinh" }
                        ]
                    }
                ]
            },
            "do-luu-niem": {
                defaultIllust: {
                    title: "Đồ Lưu Niệm Đặc Trưng Huế (8 Món)",
                    caption: "Nón bài thơ, áo dài tím Huế, dầu tràm Lộc Thủy, thổ cẩm A Lưới và quà tặng hoàng gia.",
                    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=600&q=80"
                },
                groups: [
                    {
                        groupTitle: "Trang Phục & Phụ Kiện Huế",
                        groupIllust: {
                            title: "Nón Bài Thơ, Áo Dài & Lụa Huế",
                            caption: "Vẻ đẹp dịu dàng đất Thần Kinh qua từng tà áo dài tím, khăn lụa và quạt xếp vẽ tay.",
                            image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=600&q=80"
                        },
                        items: [
                            { label: "Nón Bài Thơ Tây Hồ", productId: "non-la-bai-tho" },
                            { label: "Áo Dài Tím Huế Lụa Tơ Tằm", productId: "ao-dai-tim-hue" },
                            { label: "Quạt Lụa Xếp Đại Nội", productId: "quat-lua-xep-dai-noi" },
                            { label: "Khăn Lụa Tơ Tằm Cung Đình", productId: "khan-lua-to-tam-hue" }
                        ]
                    },
                    {
                        groupTitle: "Tinh Dầu, Thổ Cẩm & Kỷ Vật",
                        groupIllust: {
                            title: "Quà Tặng Tinh Hoa Làng Nghề",
                            caption: "Dầu tràm Lộc Thủy, túi thổ cẩm Zèng A Lưới, sổ tay bìa gấm và móc khóa gỗ Ngọ Môn.",
                            image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80"
                        },
                        items: [
                            { label: "Dầu Tràm Cung Đình Lộc Thủy", productId: "dau-tram-loc-thuy" },
                            { label: "Túi Vải Thổ Cẩm A Lưới", productId: "tui-tho-cam-a-luoi" },
                            { label: "Móc Khóa Gỗ Ngọ Môn", productId: "moc-khoa-ngo-mon" },
                            { label: "Sổ Tay Bìa Vải Gấm Hoàng Gia", productId: "so-tay-bia-gam-hue" }
                        ]
                    }
                ]
            },
            "do-trang-tri": {
                defaultIllust: {
                    title: "Đồ Trang Trí Mỹ Nghệ Huế (8 Món)",
                    caption: "Hoa giấy Thanh Tiên, tranh Trúc Chỉ, tranh thêu XQ, gốm Phước Tích và tượng đúc đồng Huế.",
                    image: "https://images.unsplash.com/photo-1555921015-5532091f6026?auto=format&fit=crop&w=600&q=80"
                },
                groups: [
                    {
                        groupTitle: "Hoa Giấy, Tranh & Đèn Nghệ Thuật",
                        groupIllust: {
                            title: "Nghệ Thuật Trúc Chỉ & Hoa Thanh Tiên",
                            caption: "Tô điểm không gian với hoa sen giấy, tranh thêu XQ, đèn lồng lụa và tranh Trúc Chỉ xuyên sáng.",
                            image: "https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&w=600&q=80"
                        },
                        items: [
                            { label: "Hoa Giấy Thanh Tiên Ngũ Sắc", productId: "hoa-giay-thanh-tien" },
                            { label: "Tranh Thêu Tay XQ Cố Đô", productId: "tranh-theu-xq-co-do" },
                            { label: "Đèn Lồng Tre Lụa Hoa Sen", productId: "den-long-hue" },
                            { label: "Tranh Trúc Chỉ Độc Bản", productId: "tranh-truc-chi-hue" }
                        ]
                    },
                    {
                        groupTitle: "Gốm Phước Tích, Đúc Đồng & Mành Tre",
                        groupIllust: {
                            title: "Tinh Hoa Làng Nghề Cổ Truyền Huế",
                            caption: "Gốm men tro củi Phước Tích, tượng đồng Phường Đúc, ấm trà men rạn và mành tre thư pháp.",
                            image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80"
                        },
                        items: [
                            { label: "Gốm Mỹ Nghệ Phước Tích", productId: "gom-phuoc-tich" },
                            { label: "Tượng Đồng Phường Đúc Huế", productId: "tuong-dong-phuong-duc" },
                            { label: "Mành Tre Thư Pháp Kinh Thành", productId: "manh-tre-thu-phap" },
                            { label: "Bộ Ấm Trà Gốm Men Rạn", productId: "bo-am-tra-men-ran" }
                        ]
                    }
                ]
            }
        };

        // 4. BIẾN TRẠNG THÁI TOÀN CỤC CỦA CỬA HÀNG, GIỎ HÀNG & THANH TOÁN (KHÔNG CÓ DỮ LIỆU ẢO)
        let currentSlide = 0;
        let slideInterval = null;
        let activeFilter = "all";
        let activeSort = "default";
        let searchQuery = "";
        let modalDetailQty = 1;
        let selectedModalVariant = "";
        let currentGalleryImages = [];
        let currentGalleryIndex = 0;

        // Giỏ hàng trống ban đầu — chỉ tính khi khách hàng thực tế thêm sản phẩm
        let cart = [];

        let checkoutState = {
            items: [],
            isDirectBuyNow: false,
            shippingFee: 30000,
            shippingLabel: "Nhanh (GHN / SPX Express)",
            voucherCode: "",
            paymentMethod: "cod",
            ewalletProvider: "MoMo",
            recipient: {
                name: "Nguyễn Minh Anh",
                phone: "0905 678 910",
                province: "Thừa Thiên Huế",
                district: "Thành phố Huế",
                ward: "Phường Vĩnh Ninh",
                street: "Số 45 Đường Lê Lợi"
            }
        };

        // LỊCH SỬ ĐƠN HÀNG TRỐNG BAN ĐẦU — CHỈ GHI NHẬN KHI KHÁCH THÊM GIỎ HÀNG HOẶC ĐẶT MUA THỰC TẾ
        let activeOrderTab = "all";
        let orderSearchKeyword = "";
        let placedOrders = [];

        // ==================== KHỞI TẠO ====================
        document.addEventListener("DOMContentLoaded", () => {
            if (window.lucide) {
                lucide.createIcons();
            }
            renderHeroSlider();
            startAutoSlide();
            renderShopProducts();
            updateCartUI();
            updateOrdersBadge();
            initMegaMenu();
        });

        // ==================== HERO SLIDER (BANNER DI SẢN) ====================
        function renderHeroSlider() {
            const container = document.getElementById("hero-slides-container");
            const dots = document.getElementById("hero-dots");

            container.innerHTML = heroSlides.map((slide, idx) => `
                <div class="absolute inset-0 transition-opacity duration-700 ease-in-out ${idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}">
                    <img src="${slide.image}" alt="${slide.title}" onerror="this.src='https://placehold.co/1600x600/2D142A/E5C158?text=Di+San+Co+Do+Hue'" class="w-full h-full object-cover object-center transform scale-105 transition-transform duration-[6000ms]">
                    <div class="absolute inset-0 bg-gradient-to-r from-hue-purpleDark/95 via-hue-purpleDark/70 to-transparent"></div>
                    <div class="absolute inset-0 bg-gradient-to-t from-hue-purpleDark/75 via-transparent to-hue-purpleDark/25"></div>
                    
                    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
                        <div class="max-w-2xl text-white space-y-4">
                            <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-hue-gold/25 border border-hue-gold text-hue-goldLight text-xs font-bold uppercase tracking-widest backdrop-blur-xs">
                                <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> ${slide.badge}
                            </span>
                            <h1 class="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight drop-shadow">
                                ${slide.title}
                            </h1>
                            <p class="text-hue-goldLight font-serif italic text-base sm:text-xl">
                                ${slide.subtitle}
                            </p>
                            <p class="text-amber-50/90 text-xs sm:text-base leading-relaxed max-w-xl">
                                ${slide.desc}
                            </p>
                            <div class="pt-2 flex flex-wrap gap-3">
                                <button type="button" onclick="${slide.ctaAction}" class="px-6 py-3.5 rounded-xl bg-gradient-to-r from-hue-gold to-amber-600 hover:from-hue-goldLight hover:to-hue-gold text-hue-purpleDark font-bold text-sm shadow-gold transition flex items-center gap-2 cursor-pointer">
                                    <i data-lucide="shopping-bag" class="w-4 h-4"></i> ${slide.ctaText}
                                </button>
                                <button type="button" onclick="navigateToSpecialFilter('ban-chay')" class="px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/40 font-semibold text-sm backdrop-blur-xs transition flex items-center gap-2 cursor-pointer">
                                    <i data-lucide="flame" class="w-4 h-4 text-hue-goldLight"></i> Top Bán Chạy
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `).join("");

            dots.innerHTML = heroSlides.map((_, idx) => `
                <button type="button" onclick="goToSlide(${idx})" aria-label="Banner ${idx + 1}" class="h-2.5 rounded-full transition-all cursor-pointer ${idx === currentSlide ? 'w-8 bg-hue-gold' : 'w-2.5 bg-white/40 hover:bg-white/75'}"></button>
            `).join("");

            refreshIcons();
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % heroSlides.length;
            renderHeroSlider();
        }

        function prevSlide() {
            currentSlide = (currentSlide - 1 + heroSlides.length) % heroSlides.length;
            renderHeroSlider();
        }

        function goToSlide(idx) {
            currentSlide = idx;
            renderHeroSlider();
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5500);
        }

        function startAutoSlide() {
            slideInterval = setInterval(nextSlide, 5500);
        }

        // ==================== MEGA MENU (SLIDE 3: HÌNH ẢNH MINH HỌA + 2 NÚT BÁN CHẠY / ƯU ĐÃI) ====================
        function initMegaMenu() {
            const navItems = document.querySelectorAll(".nav-item");
            const megaContainer = document.getElementById("mega-menu-container");
            let closeTimer;

            navItems.forEach(item => {
                item.addEventListener("mouseenter", () => {
                    clearTimeout(closeTimer);
                    const menuKey = item.getAttribute("data-menu");
                    renderMegaMenu(menuKey);
                    showMegaMenu();
                });

                item.addEventListener("mouseleave", () => {
                    closeTimer = setTimeout(hideMegaMenu, 180);
                });
            });

            megaContainer.addEventListener("mouseenter", () => clearTimeout(closeTimer));
            megaContainer.addEventListener("mouseleave", () => {
                closeTimer = setTimeout(hideMegaMenu, 180);
            });
        }

        function showMegaMenu() {
            const megaContainer = document.getElementById("mega-menu-container");
            megaContainer.classList.remove("opacity-0", "invisible", "pointer-events-none", "translate-y-2");
            megaContainer.classList.add("opacity-100", "visible", "pointer-events-auto", "translate-y-0");
        }

        function hideMegaMenu() {
            const megaContainer = document.getElementById("mega-menu-container");
            megaContainer.classList.add("opacity-0", "invisible", "pointer-events-none", "translate-y-2");
            megaContainer.classList.remove("opacity-100", "visible", "pointer-events-auto", "translate-y-0");
        }

        function renderMegaMenu(menuKey) {
            const config = megaMenuConfig[menuKey];
            if (!config) return;

            setMegaIllustration(
                config.defaultIllust.title,
                config.defaultIllust.caption,
                config.defaultIllust.image,
                "Minh họa danh mục"
            );

            const colsContainer = document.getElementById("mega-columns-content");
            colsContainer.innerHTML = config.groups.map((group, gIdx) => `
                <div>
                    <h5 onmouseenter="previewGroupIllust('${menuKey}', ${gIdx})"
                        class="font-serif font-bold text-hue-purple text-base pb-2 mb-3 border-b-2 border-hue-gold/40 cursor-default hover:text-hue-red transition">
                        ${group.groupTitle}
                    </h5>
                    <ul class="space-y-1.5">
                        ${group.items.map(item => `
                            <li>
                                <button type="button"
                                    onmouseenter="previewProductIllust('${item.productId}')"
                                    onclick="selectMegaItem('${item.productId}')"
                                    class="w-full text-left px-3 py-2 rounded-xl text-sm text-hue-ink/85 hover:bg-hue-purple hover:text-hue-goldLight font-medium transition flex items-center justify-between group cursor-pointer">
                                    <span>${item.label}</span>
                                    <i data-lucide="chevron-right" class="w-4 h-4 opacity-0 group-hover:opacity-100 text-hue-goldLight transition"></i>
                                </button>
                            </li>
                        `).join("")}
                    </ul>
                </div>
            `).join("");

            refreshIcons();
        }

        function previewGroupIllust(menuKey, groupIdx) {
            const group = megaMenuConfig[menuKey] && megaMenuConfig[menuKey].groups[groupIdx];
            if (!group) return;
            setMegaIllustration(
                group.groupIllust.title,
                group.groupIllust.caption,
                group.groupIllust.image,
                "Minh họa nhóm hàng"
            );
        }

        function previewProductIllust(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;
            setMegaIllustration(
                product.name,
                product.desc,
                product.image,
                "Minh họa sản phẩm"
            );
        }

        function setMegaIllustration(title, caption, imageUrl, badgeLabel) {
            const imgEl = document.getElementById("mega-illust-img");
            imgEl.src = imageUrl;
            imgEl.alt = title;
            document.getElementById("mega-illust-title").textContent = title;
            document.getElementById("mega-illust-caption").textContent = caption;
            document.getElementById("mega-illust-badge").innerHTML = `<i data-lucide="image" class="w-3 h-3"></i> ${badgeLabel}`;
            refreshIcons();
        }

        function selectMegaItem(productId) {
            hideMegaMenu();
            const product = products.find(p => p.id === productId);
            if (!product) return;

            searchQuery = "";
            document.getElementById("header-search-input").value = "";
            activeFilter = product.category;
            updateFilterButtonsUI(activeFilter);
            updateShopHeaderText(activeFilter);
            updateSpecialBanner(activeFilter);
            renderShopProducts();
            scrollToShop();
            openProductModal(productId);
        }

        function navigateToSpecialFilter(filterKey) {
            hideMegaMenu();
            searchQuery = "";
            document.getElementById("header-search-input").value = "";
            if (filterKey === "ban-chay") {
                activeSort = "bestseller";
                document.getElementById("sort-select").value = "bestseller";
            } else {
                activeSort = "default";
                document.getElementById("sort-select").value = "default";
            }
            applyShopFilter(filterKey, true);
        }

        // ==================== BỘ LỌC & HIỂN THỊ SẢN PHẨM CỬA HÀNG ====================
        function applyShopFilter(filterKey, shouldScroll = true) {
            activeFilter = filterKey;
            updateFilterButtonsUI(filterKey);
            updateShopHeaderText(filterKey);
            updateSpecialBanner(filterKey);
            renderShopProducts();
            if (shouldScroll) {
                scrollToShop();
            }
        }

        function updateFilterButtonsUI(filterKey) {
            document.querySelectorAll(".shop-filter-btn").forEach(btn => {
                const btnFilter = btn.getAttribute("data-filter");
                if (btnFilter === filterKey) {
                    btn.classList.add("bg-hue-purple", "text-hue-goldLight", "shadow");
                    btn.classList.remove("bg-white", "text-hue-ink");
                } else {
                    btn.classList.remove("bg-hue-purple", "text-hue-goldLight", "shadow");
                    btn.classList.add("bg-white", "text-hue-ink");
                }
            });
        }

        function updateSpecialBanner(filterKey) {
            const banner = document.getElementById("special-filter-banner");
            const badge = document.getElementById("special-filter-badge");
            const desc = document.getElementById("special-filter-desc");

            if (filterKey === "ban-chay") {
                banner.classList.remove("hidden");
                badge.textContent = "🔥 Bán chạy";
                desc.textContent = "Đang hiển thị các đặc sản Huế có lượt đặt mua cao nhất từ danh mục.";
            } else if (filterKey === "uu-dai") {
                banner.classList.remove("hidden");
                badge.textContent = "🏷️ Ưu đãi";
                desc.textContent = "Đang hiển thị các sản phẩm đặc sản & quà tặng Huế đang có chương trình ưu đãi.";
            } else {
                banner.classList.add("hidden");
            }
        }

        function updateShopHeaderText(filterKey) {
            const eyebrow = document.getElementById("shop-section-eyebrow");
            const title = document.getElementById("shop-section-title");
            const subtitle = document.getElementById("shop-section-subtitle");

            const headers = {
                "all": {
                    eyebrow: "Gian Hàng Trực Tuyến",
                    title: "Tất Cả Đặc Sản & Quà Tặng Huế",
                    subtitle: "Khám phá trọn vẹn hương vị ẩm thực Tiến Vua và tinh hoa làng nghề thủ công Cố đô."
                },
                "ban-chay": {
                    eyebrow: "Top Sản Phẩm Được Yêu Thích Nhất",
                    title: "Đặc Sản Huế Bán Chạy Nhất",
                    subtitle: "Những thức quà bánh kẹo và đồ lưu niệm có lượt đặt mua cao nhất từ du khách."
                },
                "uu-dai": {
                    eyebrow: "Chương Trình Khuyến Mãi",
                    title: "Sản Phẩm Đang Có Ưu Đãi",
                    subtitle: "Ưu đãi hấp dẫn khi đặt mua các dòng đặc sản và quà tặng thủ công Cố đô."
                },
                "do-an": {
                    eyebrow: "Ẩm Thực Tiến Vua Xứ Huế",
                    title: "Đồ Ăn, Bánh Kẹo & Mứt Huế",
                    subtitle: "Mè xửng, bánh thuẫn, bánh tráng ép khô, mứt hạt sen Tịnh Tâm chính gốc."
                },
                "do-luu-niem": {
                    eyebrow: "Kỷ Vật Đất Thần Kinh",
                    title: "Đồ Lưu Niệm Cố Đô Huế",
                    subtitle: "Nón lá bài thơ, áo dài ngũ thân và mô hình di sản tinh xảo làm quà tặng."
                },
                "do-trang-tri": {
                    eyebrow: "Tinh Hoa Làng Nghề",
                    title: "Đồ Trang Trí Thủ Công Huế",
                    subtitle: "Hoa sen giấy Thanh Tiên, đèn lồng lụa cung đình và trầm hương Thủy Xuân."
                }
            };

            const info = headers[filterKey] || headers["all"];
            eyebrow.innerHTML = `<i data-lucide="store" class="w-3.5 h-3.5 text-hue-gold"></i> ${info.eyebrow}`;
            title.textContent = info.title;
            subtitle.textContent = info.subtitle;
            refreshIcons();
        }

        function handleSortChange(sortValue) {
            activeSort = sortValue;
            renderShopProducts();
        }

        function handleLiveSearch(val) {
            searchQuery = val.trim().toLowerCase();
            renderShopProducts();
        }

        function scrollToShop() {
            const el = document.getElementById("cua-hang-dac-san");
            if (el) {
                el.scrollIntoView({ behavior: "smooth" });
            }
        }

        function renderShopProducts() {
            const grid = document.getElementById("products-grid");
            const countEl = document.getElementById("product-count");

            let filtered = [...products];

            if (activeFilter === "ban-chay") {
                filtered = filtered.filter(p => p.isBestSeller);
            } else if (activeFilter === "uu-dai") {
                filtered = filtered.filter(p => p.isPromo);
            } else if (activeFilter !== "all") {
                filtered = filtered.filter(p => p.category === activeFilter);
            }

            if (searchQuery) {
                filtered = filtered.filter(p =>
                    p.name.toLowerCase().includes(searchQuery) ||
                    p.subCategory.toLowerCase().includes(searchQuery) ||
                    p.desc.toLowerCase().includes(searchQuery)
                );
            }

            if (activeSort === "bestseller") {
                filtered.sort((a, b) => b.soldCount - a.soldCount);
            } else if (activeSort === "price-asc") {
                filtered.sort((a, b) => a.price - b.price);
            } else if (activeSort === "price-desc") {
                filtered.sort((a, b) => b.price - a.price);
            }

            countEl.textContent = filtered.length;

            if (filtered.length === 0) {
                grid.innerHTML = `
                    <div class="col-span-full bg-white rounded-2xl p-12 text-center border border-hue-gold/30 space-y-3">
                        <i data-lucide="search-x" class="w-12 h-12 text-hue-gold mx-auto"></i>
                        <h3 class="font-serif text-xl font-bold text-hue-purple">Không tìm thấy sản phẩm phù hợp</h3>
                        <p class="text-xs sm:text-sm text-hue-ink/70">Quý khách vui lòng thử từ khóa khác hoặc xem toàn bộ đặc sản Huế.</p>
                        <button type="button" onclick="searchQuery=''; document.getElementById('header-search-input').value=''; applyShopFilter('all', false)" class="px-5 py-2.5 rounded-xl bg-hue-purple text-hue-goldLight text-xs font-bold cursor-pointer">Xem tất cả sản phẩm</button>
                    </div>
                `;
                refreshIcons();
                return;
            }

            grid.innerHTML = filtered.map(p => `
                <div class="bg-white rounded-2xl overflow-hidden shadow-imperial border border-hue-gold/25 hover:border-hue-gold transition group flex flex-col justify-between">
                    <div>
                        <div onclick="openProductModal('${p.id}')" class="relative h-56 overflow-hidden bg-hue-sand cursor-pointer">
                            <img src="${p.image}" alt="${p.name}" onerror="this.src='https://placehold.co/600x450/FAF7F2/4A2545?text=Dac+San+Hue'" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
                            <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
                                ${p.isBestSeller ? `<span class="px-2.5 py-1 rounded-lg bg-hue-gold text-hue-purpleDark text-[11px] font-bold shadow">🔥 Bán chạy</span>` : ''}
                                ${p.isPromo ? `<span class="px-2.5 py-1 rounded-lg bg-hue-red text-white text-[11px] font-bold shadow">Ưu đãi</span>` : ''}
                            </div>
                            ${p.images && p.images.length > 1 ? `
                                <span class="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/60 text-white text-[10px] font-medium flex items-center gap-1">
                                    <i data-lucide="images" class="w-3 h-3"></i> ${p.images.length} ảnh
                                </span>
                            ` : ''}
                        </div>

                        <div class="p-4">
                            <span class="text-[11px] font-semibold uppercase tracking-wider text-hue-purple/75">${p.subCategory}</span>
                            <h3 onclick="openProductModal('${p.id}')" class="font-serif font-bold text-base sm:text-lg text-hue-ink group-hover:text-hue-purple transition mt-1 line-clamp-1 cursor-pointer">${p.name}</h3>
                            <p class="text-xs text-hue-ink/70 mt-1.5 line-clamp-2 leading-relaxed">${p.desc}</p>
                        </div>
                    </div>

                    <div class="px-4 pb-4 pt-2 border-t border-hue-gold/15 space-y-3">
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-lg font-extrabold text-hue-red">${formatVND(p.price)}</span>
                            <div class="flex items-center gap-2 text-[11px] text-hue-ink/70">
                                <span class="inline-flex items-center gap-0.5 text-amber-500 font-semibold">
                                    <i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400 text-amber-400"></i> 5.0
                                </span>
                                ${p.soldCount > 0 ? `<span class="text-hue-ink/60">| Đã bán ${p.soldCount.toLocaleString('vi-VN')}</span>` : ''}
                            </div>
                        </div>
                        <div class="grid grid-cols-2 gap-2">
                            <button type="button" onclick="addToCart('${p.id}', 1)" class="py-2.5 px-2 rounded-xl border border-hue-gold bg-hue-gold/15 hover:bg-hue-gold/30 text-hue-purple font-bold text-xs transition flex items-center justify-center gap-1 cursor-pointer">
                                <i data-lucide="shopping-cart" class="w-3.5 h-3.5"></i> Thêm giỏ
                            </button>
                            <button type="button" onclick="buyNowDirect('${p.id}', 1)" class="py-2.5 px-2 rounded-xl bg-hue-purple hover:bg-hue-purpleDark text-hue-goldLight font-bold text-xs transition flex items-center justify-center gap-1 cursor-pointer">
                                <i data-lucide="zap" class="w-3.5 h-3.5"></i> Mua ngay
                            </button>
                        </div>
                    </div>
                </div>
            `).join("");

            refreshIcons();
        }

        // ==================== MODAL CHI TIẾT SẢN PHẨM (XEM NHIỀU HÌNH ẢNH & CHỌN PHÂN LOẠI) ====================
        function openProductModal(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;

            modalDetailQty = 1;
            const variantsList = (product.variants && product.variants.length > 0) ? product.variants : [product.subCategory];
            selectedModalVariant = variantsList[0];
            currentGalleryImages = (product.images && product.images.length > 0) ? product.images : [product.image];
            currentGalleryIndex = 0;

            const modal = document.getElementById("product-detail-modal");
            const body = document.getElementById("product-detail-body");

            body.innerHTML = `
                <div class="grid grid-cols-1 sm:grid-cols-2">
                    <!-- CỘT TRÁI: GALLERY NHIỀU HÌNH ẢNH CỦA SẢN PHẨM -->
                    <div class="bg-white p-4 flex flex-col justify-between border-b sm:border-b-0 sm:border-r border-hue-gold/25">
                        <div class="relative h-64 sm:h-72 rounded-xl overflow-hidden bg-hue-cream border border-hue-gold/30 group">
                            <img id="modal-main-product-img" src="${currentGalleryImages[0]}" alt="${product.name}" onerror="this.src='https://placehold.co/600x450/FAF7F2/4A2545?text=Dac+San+Hue'" class="w-full h-full object-cover transition-all duration-300">
                            
                            ${currentGalleryImages.length > 1 ? `
                                <button type="button" onclick="stepProductGallery(-1)" aria-label="Ảnh trước" class="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-hue-purpleDark/75 hover:bg-hue-gold text-white hover:text-hue-purpleDark flex items-center justify-center shadow transition cursor-pointer">
                                    <i data-lucide="chevron-left" class="w-4 h-4"></i>
                                </button>
                                <button type="button" onclick="stepProductGallery(1)" aria-label="Ảnh tiếp" class="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-hue-purpleDark/75 hover:bg-hue-gold text-white hover:text-hue-purpleDark flex items-center justify-center shadow transition cursor-pointer">
                                    <i data-lucide="chevron-right" class="w-4 h-4"></i>
                                </button>
                                <span id="modal-gallery-counter" class="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-black/65 text-white text-[11px] font-medium">
                                    1 / ${currentGalleryImages.length}
                                </span>
                            ` : ''}
                        </div>

                        <!-- Hàng ảnh thu nhỏ (Thumbnails) -->
                        <div class="mt-3">
                            <p class="text-[11px] text-hue-ink/60 mb-1.5 flex items-center gap-1">
                                <i data-lucide="images" class="w-3.5 h-3.5 text-hue-gold"></i> Bấm vào ảnh nhỏ để xem từng góc sản phẩm (${currentGalleryImages.length} ảnh):
                            </p>
                            <div class="grid grid-cols-3 gap-2" id="modal-gallery-thumbs">
                                ${currentGalleryImages.map((imgUrl, idx) => `
                                    <button type="button" onclick="selectProductGalleryImage(${idx})" data-thumb-idx="${idx}" class="gallery-thumb-btn h-16 rounded-lg overflow-hidden border-2 transition cursor-pointer ${idx === 0 ? 'border-hue-red ring-1 ring-hue-red' : 'border-gray-200 opacity-75 hover:opacity-100'}">
                                        <img src="${imgUrl}" alt="${product.name} - ảnh ${idx + 1}" onerror="this.src='https://placehold.co/150x150/FAF7F2/4A2545?text=Hue'" class="w-full h-full object-cover">
                                    </button>
                                `).join("")}
                            </div>
                        </div>
                    </div>

                    <!-- CỘT PHẢI: THÔNG TIN CHI TIẾT, PHÂN LOẠI HÀNG & NÚT MUA -->
                    <div class="p-6 flex flex-col justify-between space-y-4">
                        <div>
                            <div class="flex flex-wrap gap-1.5 mb-2">
                                <span class="px-2.5 py-1 rounded-lg bg-hue-gold/25 text-hue-purple text-xs font-bold">${product.subCategory}</span>
                                ${product.isBestSeller ? `<span class="px-2.5 py-1 rounded-lg bg-hue-gold text-hue-purpleDark text-xs font-bold">🔥 Bán chạy</span>` : ''}
                                ${product.isPromo ? `<span class="px-2.5 py-1 rounded-lg bg-hue-red text-white text-xs font-bold">Ưu đãi</span>` : ''}
                            </div>
                            <h3 class="font-serif text-xl sm:text-2xl font-bold text-hue-purple">${product.name}</h3>
                            <p id="modal-sold" class="text-xs text-hue-ink/65 mt-1 flex items-center gap-1.5">
                                <span class="inline-flex items-center gap-0.5 text-amber-500 font-semibold">
                                    <i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400 text-amber-400"></i> 5.0
                                </span>
                                <span>&bull;</span>
                                <span>${product.soldCount > 0 ? `Đã bán <strong>${product.soldCount.toLocaleString('vi-VN')}</strong>` : 'Chưa có lượt bán'}</span>
                                <span>&bull; Còn hàng</span>
                            </p>
                            
                            <!-- Hiển thị duy nhất một mức giá bán -->
                            <div class="mt-3 p-3 rounded-xl bg-white border border-hue-gold/30">
                                <span class="text-2xl font-extrabold text-hue-red">${formatVND(product.price)}</span>
                            </div>

                            <p class="text-xs sm:text-sm text-hue-ink/85 leading-relaxed mt-3">${product.desc}</p>

                            <!-- Chọn phân loại hàng (Trọng lượng / Kích thước / Mẫu mã) -->
                            <div class="mt-3.5">
                                <span class="text-xs font-bold text-hue-ink block mb-1.5">Phân loại hàng:</span>
                                <div class="flex flex-wrap gap-1.5" id="modal-variant-buttons">
                                    ${variantsList.map((v, idx) => `
                                        <button type="button" onclick="selectModalVariant(this, '${v.replace(/'/g, "\\'")}')" class="modal-variant-btn px-2.5 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${idx === 0 ? 'border-hue-red bg-red-50 text-hue-red font-bold' : 'border-gray-300 bg-white text-hue-ink hover:border-hue-gold'}">
                                            ${v}
                                        </button>
                                    `).join("")}
                                </div>
                            </div>
                            
                            <!-- Bộ chọn số lượng -->
                            <div class="mt-3.5 flex items-center gap-3">
                                <span class="text-xs font-bold text-hue-ink">Số lượng:</span>
                                <div class="flex items-center border border-hue-gold/60 rounded-xl bg-white overflow-hidden">
                                    <button type="button" onclick="updateModalDetailQty(-1)" class="w-8 h-8 hover:bg-hue-cream font-bold text-sm cursor-pointer">-</button>
                                    <span id="modal-detail-qty" class="w-10 text-center font-bold text-sm">1</span>
                                    <button type="button" onclick="updateModalDetailQty(1)" class="w-8 h-8 hover:bg-hue-cream font-bold text-sm cursor-pointer">+</button>
                                </div>
                            </div>

                            <ul class="mt-3 space-y-1 text-xs text-hue-ink/75 bg-white p-3 rounded-xl border border-hue-gold/25">
                                <li>✓ Đóng gói chuẩn quà biếu đặc sản Huế</li>
                                <li>✓ Giao hàng toàn quốc từ 2 - 4 ngày</li>
                                <li>✓ Đồng kiểm hàng trước khi thanh toán</li>
                            </ul>
                        </div>

                        <!-- Đồng thời 2 nút: "Thêm vào giỏ hàng" và "Mua ngay" -->
                        <div class="grid grid-cols-2 gap-2.5 pt-1">
                            <button type="button" onclick="handleModalAddCart('${product.id}')" class="py-3 px-3 rounded-xl border-2 border-hue-gold bg-hue-gold/15 hover:bg-hue-gold/30 text-hue-purple font-bold text-xs sm:text-sm transition flex items-center justify-center gap-1.5 cursor-pointer">
                                <i data-lucide="shopping-cart" class="w-4 h-4"></i> Thêm vào giỏ hàng
                            </button>
                            <button type="button" onclick="handleModalBuyNow('${product.id}')" class="py-3 px-3 rounded-xl bg-gradient-to-r from-hue-red to-red-700 hover:from-red-700 hover:to-hue-red text-white font-bold text-xs sm:text-sm shadow-imperial transition flex items-center justify-center gap-1.5 cursor-pointer">
                                <i data-lucide="zap" class="w-4 h-4 text-hue-goldLight"></i> Mua ngay
                            </button>
                        </div>
                    </div>
                </div>
            `;
            modal.classList.remove("hidden");
            modal.classList.add("flex");
            refreshIcons();
        }

        function selectModalVariant(btnEl, variantName) {
            selectedModalVariant = variantName;
            document.querySelectorAll(".modal-variant-btn").forEach(b => {
                b.classList.remove("border-hue-red", "bg-red-50", "text-hue-red", "font-bold");
                b.classList.add("border-gray-300", "bg-white", "text-hue-ink");
            });
            btnEl.classList.remove("border-gray-300", "bg-white", "text-hue-ink");
            btnEl.classList.add("border-hue-red", "bg-red-50", "text-hue-red", "font-bold");
        }

        function selectProductGalleryImage(idx) {
            if (!currentGalleryImages || currentGalleryImages.length === 0) return;
            currentGalleryIndex = (idx + currentGalleryImages.length) % currentGalleryImages.length;

            const mainImg = document.getElementById("modal-main-product-img");
            if (mainImg) {
                mainImg.src = currentGalleryImages[currentGalleryIndex];
            }

            const counter = document.getElementById("modal-gallery-counter");
            if (counter) {
                counter.textContent = `${currentGalleryIndex + 1} / ${currentGalleryImages.length}`;
            }

            document.querySelectorAll(".gallery-thumb-btn").forEach(btn => {
                const thumbIdx = parseInt(btn.getAttribute("data-thumb-idx"), 10);
                if (thumbIdx === currentGalleryIndex) {
                    btn.classList.remove("border-gray-200", "opacity-75");
                    btn.classList.add("border-hue-red", "ring-1", "ring-hue-red", "opacity-100");
                } else {
                    btn.classList.remove("border-hue-red", "ring-1", "ring-hue-red", "opacity-100");
                    btn.classList.add("border-gray-200", "opacity-75");
                }
            });
        }

        function stepProductGallery(delta) {
            selectProductGalleryImage(currentGalleryIndex + delta);
        }

        function updateModalDetailQty(delta) {
            modalDetailQty = Math.max(1, modalDetailQty + delta);
            const qtyEl = document.getElementById("modal-detail-qty");
            if (qtyEl) qtyEl.textContent = modalDetailQty;
        }

        function handleModalAddCart(productId) {
            addToCart(productId, modalDetailQty, selectedModalVariant);
            closeProductModal();
        }

        function handleModalBuyNow(productId) {
            const qty = modalDetailQty;
            const variant = selectedModalVariant;
            closeProductModal();
            buyNowDirect(productId, qty, variant);
        }

        function closeProductModal() {
            const modal = document.getElementById("product-detail-modal");
            modal.classList.add("hidden");
            modal.classList.remove("flex");
        }

        // ==================== GIỎ HÀNG & ĐỒNG BỘ TỰ ĐỘNG SANG ĐƠN MUA ====================
        function syncCartToDraftOrder() {
            // Tìm xem đã có đơn hàng tạm từ giỏ hàng trong Đơn Mua chưa
            const draftIndex = placedOrders.findIndex(o => o.isCartDraft === true);

            if (cart.length === 0) {
                if (draftIndex !== -1) {
                    placedOrders.splice(draftIndex, 1);
                }
                updateOrdersBadge();
                return;
            }

            const mappedItems = cart.map(cItem => {
                const p = products.find(prod => prod.id === cItem.id);
                const variantText = cItem.variant || (p.variants && p.variants[0]) || p.subCategory;
                return {
                    id: p.id,
                    name: p.name,
                    variant: `Phân loại hàng: ${variantText}`,
                    qty: cItem.qty,
                    price: p.price,
                    image: p.image
                };
            });

            const cartSubtotal = mappedItems.reduce((sum, it) => sum + it.price * it.qty, 0);

            if (draftIndex !== -1) {
                placedOrders[draftIndex].items = mappedItems;
                placedOrders[draftIndex].total = cartSubtotal;
                placedOrders[draftIndex].date = new Date().toLocaleString("vi-VN");
            } else {
                const draftCode = "GH" + Math.floor(100000 + Math.random() * 900000);
                placedOrders.unshift({
                    code: draftCode,
                    isCartDraft: true,
                    shopName: "Đặc Sản Cố Đô Huế - Gian Hàng Chính Hãng",
                    shopBadge: "Yêu thích+",
                    date: new Date().toLocaleString("vi-VN"),
                    statusKey: "unpaid",
                    shippingStatusText: "Sản phẩm đã thêm vào giỏ — Chờ tiến hành thanh toán",
                    statusUpperLabel: "CHỜ THANH TOÁN",
                    recipient: { ...checkoutState.recipient },
                    items: mappedItems,
                    shippingLabel: "Chưa chọn vận chuyển",
                    paymentLabel: "Chưa thanh toán (Từ Giỏ hàng)",
                    total: cartSubtotal
                });
            }

            updateOrdersBadge();
        }

        function addToCart(productId, qtyToAdd = 1, variantName = "") {
            const product = products.find(p => p.id === productId);
            if (!product) return;

            const chosenVariant = variantName || (product.variants && product.variants[0]) || product.subCategory;
            const existing = cart.find(i => i.id === productId && i.variant === chosenVariant);
            if (existing) {
                existing.qty += qtyToAdd;
            } else {
                cart.push({ id: productId, qty: qtyToAdd, variant: chosenVariant });
            }
            updateCartUI();
            syncCartToDraftOrder();
            showToast(`Đã thêm ${qtyToAdd} "${product.name}" (${chosenVariant}) vào giỏ hàng & Đơn Mua!`);
        }

        function changeCartQty(productId, delta, variantName = "") {
            const item = cart.find(i => i.id === productId && (!variantName || i.variant === variantName));
            if (!item) return;
            item.qty += delta;
            if (item.qty <= 0) {
                cart = cart.filter(i => !(i.id === productId && (!variantName || i.variant === variantName)));
            }
            updateCartUI();
            syncCartToDraftOrder();
        }

        function updateCartUI() {
            const badge = document.getElementById("cart-badge");
            const container = document.getElementById("cart-items-container");
            const totalEl = document.getElementById("cart-total");

            const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
            badge.textContent = totalItems;

            if (cart.length === 0) {
                container.innerHTML = `
                    <div class="text-center py-12 space-y-3">
                        <i data-lucide="shopping-bag" class="w-12 h-12 text-hue-gold/60 mx-auto"></i>
                        <p class="text-sm text-hue-ink/70">Giỏ hàng của bạn đang trống.</p>
                        <button type="button" onclick="toggleCartDrawer()" class="px-4 py-2 rounded-xl bg-hue-purple text-hue-goldLight text-xs font-bold cursor-pointer">Tiếp tục mua sắm</button>
                    </div>
                `;
                totalEl.textContent = "0đ";
                refreshIcons();
                return;
            }

            let subtotal = 0;
            container.innerHTML = cart.map(item => {
                const product = products.find(p => p.id === item.id);
                if (!product) return "";
                const variantLabel = item.variant || (product.variants && product.variants[0]) || product.subCategory;
                const safeVariant = variantLabel.replace(/'/g, "\\'");
                subtotal += product.price * item.qty;
                return `
                    <div class="flex gap-3 bg-white p-3 rounded-xl border border-hue-gold/30 shadow-xs">
                        <img src="${product.image}" alt="${product.name}" onerror="this.src='https://placehold.co/150x150/FAF7F2/4A2545?text=Hue'" class="w-16 h-16 rounded-lg object-cover shrink-0">
                        <div class="flex-1 min-w-0">
                            <h4 class="font-bold text-xs sm:text-sm text-hue-ink truncate">${product.name}</h4>
                            <span class="text-[11px] text-gray-500 block truncate">Phân loại: ${variantLabel}</span>
                            <span class="text-xs font-bold text-hue-purple block mt-0.5">${formatVND(product.price)}</span>
                            <div class="flex items-center justify-between mt-2">
                                <div class="flex items-center gap-2">
                                    <button type="button" onclick="changeCartQty('${product.id}', -1, '${safeVariant}')" class="w-6 h-6 rounded-md bg-hue-cream hover:bg-hue-gold/30 font-bold text-xs cursor-pointer">-</button>
                                    <span class="text-xs font-bold w-5 text-center">${item.qty}</span>
                                    <button type="button" onclick="changeCartQty('${product.id}', 1, '${safeVariant}')" class="w-6 h-6 rounded-md bg-hue-cream hover:bg-hue-gold/30 font-bold text-xs cursor-pointer">+</button>
                                </div>
                                <button type="button" onclick="changeCartQty('${product.id}', -${item.qty}, '${safeVariant}')" class="text-[11px] text-gray-400 hover:text-hue-red cursor-pointer">Xóa</button>
                            </div>
                        </div>
                    </div>
                `;
            }).join("");

            totalEl.textContent = formatVND(subtotal);
            refreshIcons();
        }

        function toggleCartDrawer() {
            const drawer = document.getElementById("cart-drawer");
            drawer.classList.toggle("hidden");
            drawer.classList.toggle("flex");
        }

        // ==================== QUY TRÌNH THANH TOÁN VẬN HÀNH CHUẨN SHOPEE ====================
        function buyNowDirect(productId, qty = 1, variantName = "") {
            const product = products.find(p => p.id === productId);
            if (!product) return;
            const chosenVariant = variantName || (product.variants && product.variants[0]) || product.subCategory;
            checkoutState.items = [{ id: productId, qty: qty, variant: chosenVariant }];
            checkoutState.isDirectBuyNow = true;
            checkoutState.voucherCode = "";
            document.getElementById("checkout-voucher-input").value = "";
            document.getElementById("applied-voucher-tag").classList.add("hidden");
            openShopeeCheckout();
        }

        function openCheckoutFromCart() {
            if (cart.length === 0) {
                showToast("Giỏ hàng đang trống, quý khách vui lòng chọn sản phẩm trước!");
                return;
            }
            toggleCartDrawer();
            checkoutState.items = cart.map(i => ({ ...i }));
            checkoutState.isDirectBuyNow = false;
            checkoutState.voucherCode = "";
            document.getElementById("checkout-voucher-input").value = "";
            document.getElementById("applied-voucher-tag").classList.add("hidden");
            openShopeeCheckout();
        }

        function openShopeeCheckout() {
            const modal = document.getElementById("shopee-checkout-modal");
            modal.classList.remove("hidden");
            modal.classList.add("flex");
            renderCheckoutItems();
            selectPaymentMethod(checkoutState.paymentMethod);
            recalculateShopeeTotals();
            refreshIcons();
        }

        function closeShopeeCheckout() {
            const modal = document.getElementById("shopee-checkout-modal");
            modal.classList.add("hidden");
            modal.classList.remove("flex");
        }

        function toggleAddressEditor() {
            const disp = document.getElementById("address-display-view");
            const form = document.getElementById("address-edit-form");
            disp.classList.toggle("hidden");
            form.classList.toggle("hidden");
        }

        function saveRecipientAddress() {
            const name = document.getElementById("input-addr-name").value.trim();
            const phone = document.getElementById("input-addr-phone").value.trim();
            const province = document.getElementById("input-addr-province").value.trim();
            const district = document.getElementById("input-addr-district").value.trim();
            const ward = document.getElementById("input-addr-ward").value.trim();
            const street = document.getElementById("input-addr-street").value.trim();

            if (!name || !phone || !street) {
                showToast("Vui lòng nhập đầy đủ Họ tên, Số điện thoại và Địa chỉ cụ thể!");
                return;
            }

            checkoutState.recipient = { name, phone, province, district, ward, street };
            document.getElementById("disp-recipient-name").textContent = name;
            document.getElementById("disp-recipient-phone").textContent = phone;
            document.getElementById("disp-recipient-fulladdr").textContent = `${street}, ${ward}, ${district}, ${province}`;

            toggleAddressEditor();
            showToast("Đã cập nhật địa chỉ nhận hàng!");
        }

        function renderCheckoutItems() {
            const listEl = document.getElementById("checkout-items-list");
            listEl.innerHTML = checkoutState.items.map(item => {
                const product = products.find(p => p.id === item.id);
                if (!product) return "";
                const variantLabel = item.variant || (product.variants && product.variants[0]) || product.subCategory;
                const lineTotal = product.price * item.qty;
                return `
                    <div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div class="flex items-center gap-3">
                            <img src="${product.image}" alt="${product.name}" onerror="this.src='https://placehold.co/150x150/FAF7F2/4A2545?text=Hue'" class="w-14 h-14 rounded-lg object-cover border border-gray-200 shrink-0">
                            <div>
                                <h5 class="font-bold text-xs sm:text-sm text-hue-ink">${product.name}</h5>
                                <span class="text-[11px] text-gray-500 block">Phân loại: ${variantLabel}</span>
                                <span class="sm:hidden text-xs font-semibold text-hue-purple mt-0.5 block">${formatVND(product.price)} x ${item.qty}</span>
                            </div>
                        </div>
                        <div class="flex items-center justify-between sm:justify-end gap-6 text-xs sm:text-sm">
                            <span class="hidden sm:inline text-gray-600">${formatVND(product.price)}</span>
                            <span class="hidden sm:inline text-gray-600">x${item.qty}</span>
                            <span class="font-bold text-hue-ink sm:w-24 text-right">${formatVND(lineTotal)}</span>
                        </div>
                    </div>
                `;
            }).join("");
        }

        function selectShippingMethod(radioEl) {
            checkoutState.shippingFee = parseInt(radioEl.getAttribute("data-fee"), 10) || 30000;
            const labels = {
                fast: "Nhanh (GHN / SPX Express)",
                express: "Hỏa tốc nội thành Huế",
                economy: "Tiết kiệm"
            };
            checkoutState.shippingLabel = labels[radioEl.value] || "Nhanh";

            document.querySelectorAll("#shipping-methods-group label").forEach(lbl => {
                lbl.classList.remove("border-hue-purple", "ring-1", "ring-hue-purple");
                lbl.classList.add("border-gray-200");
            });
            radioEl.closest("label").classList.remove("border-gray-200");
            radioEl.closest("label").classList.add("border-hue-purple", "ring-1", "ring-hue-purple");

            recalculateShopeeTotals();
            if (checkoutState.paymentMethod === "vietqr" || checkoutState.paymentMethod === "ewallet") {
                selectPaymentMethod(checkoutState.paymentMethod);
            }
        }

        function quickSelectVoucher(code) {
            document.getElementById("checkout-voucher-input").value = code;
            applyCheckoutVoucherCode();
        }

        function applyCheckoutVoucherCode() {
            const raw = document.getElementById("checkout-voucher-input").value.trim().toUpperCase();
            const tagEl = document.getElementById("applied-voucher-tag");

            if (raw === "HUECODO10") {
                checkoutState.voucherCode = "HUECODO10";
                tagEl.textContent = "Đã áp dụng HUECODO10 (-10%)";
                tagEl.classList.remove("hidden");
                showToast("🎉 Áp dụng mã HUECODO10 giảm 10% giá trị đơn hàng!");
            } else if (raw === "FREESHIP") {
                checkoutState.voucherCode = "FREESHIP";
                tagEl.textContent = "Đã áp dụng FREESHIP (Giảm tối đa 30k ship)";
                tagEl.classList.remove("hidden");
                showToast("🚚 Áp dụng mã FREESHIP miễn phí vận chuyển!");
            } else if (raw === "") {
                checkoutState.voucherCode = "";
                tagEl.classList.add("hidden");
            } else {
                showToast("Mã chưa hợp lệ. Quý khách dùng thử mã HUECODO10 hoặc FREESHIP!");
                return;
            }
            recalculateShopeeTotals();
            if (checkoutState.paymentMethod === "vietqr" || checkoutState.paymentMethod === "ewallet") {
                selectPaymentMethod(checkoutState.paymentMethod);
            }
        }

        function calculateCheckoutBreakdown() {
            const subtotal = checkoutState.items.reduce((sum, item) => {
                const p = products.find(prod => prod.id === item.id);
                return sum + (p ? p.price * item.qty : 0);
            }, 0);

            let discount = 0;
            if (checkoutState.voucherCode === "HUECODO10") {
                discount = Math.round(subtotal * 0.1);
            } else if (checkoutState.voucherCode === "FREESHIP") {
                discount = Math.min(checkoutState.shippingFee, 30000);
            }

            const grandTotal = Math.max(0, subtotal + checkoutState.shippingFee - discount);
            return { subtotal, shippingFee: checkoutState.shippingFee, discount, grandTotal };
        }

        function recalculateShopeeTotals() {
            const { subtotal, shippingFee, discount, grandTotal } = calculateCheckoutBreakdown();
            document.getElementById("chk-subtotal").textContent = formatVND(subtotal);
            document.getElementById("chk-shipping-fee").textContent = formatVND(shippingFee);
            document.getElementById("chk-voucher-discount").textContent = `-${formatVND(discount)}`;
            document.getElementById("chk-grand-total").textContent = formatVND(grandTotal);
        }

        function selectPaymentMethod(method) {
            checkoutState.paymentMethod = method;
            const { grandTotal } = calculateCheckoutBreakdown();

            document.querySelectorAll(".pay-method-btn").forEach(btn => {
                if (btn.getAttribute("data-pay") === method) {
                    btn.classList.remove("border", "border-gray-200", "bg-white");
                    btn.classList.add("border-2", "border-hue-red", "bg-red-50/40");
                } else {
                    btn.classList.remove("border-2", "border-hue-red", "bg-red-50/40");
                    btn.classList.add("border", "border-gray-200", "bg-white");
                }
            });

            const detailBox = document.getElementById("payment-method-details");

            if (method === "cod") {
                detailBox.innerHTML = `
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-full bg-hue-red/10 text-hue-red flex items-center justify-center shrink-0">
                            <i data-lucide="package-check" class="w-5 h-5"></i>
                        </div>
                        <div>
                            <p class="font-bold text-hue-ink">Thanh toán khi nhận hàng (COD)</p>
                            <p class="text-xs text-gray-600 mt-0.5">Phí thu hộ: 0đ. Quý khách kiểm tra tình trạng gói hàng và thanh toán tiền mặt <strong>${formatVND(grandTotal)}</strong> cho nhân viên giao hàng.</p>
                        </div>
                    </div>
                `;
            } else if (method === "ewallet") {
                detailBox.innerHTML = `
                    <div class="flex flex-col sm:flex-row items-center gap-4">
                        <div class="w-28 h-28 bg-white p-2 rounded-xl border border-hue-gold shrink-0 flex flex-col items-center justify-center shadow-xs">
                            <svg class="w-20 h-20 text-hue-purpleDark" viewBox="0 0 100 100" fill="currentColor">
                                <rect x="10" y="10" width="25" height="25" fill="none" stroke="currentColor" stroke-width="6"/>
                                <rect x="17" y="17" width="11" height="11"/>
                                <rect x="65" y="10" width="25" height="25" fill="none" stroke="currentColor" stroke-width="6"/>
                                <rect x="72" y="17" width="11" height="11"/>
                                <rect x="10" y="65" width="25" height="25" fill="none" stroke="currentColor" stroke-width="6"/>
                                <rect x="17" y="72" width="11" height="11"/>
                                <rect x="45" y="15" width="10" height="10"/><rect x="45" y="35" width="10" height="25"/>
                                <rect x="15" y="45" width="20" height="10"/><rect x="65" y="45" width="25" height="10"/>
                                <rect x="45" y="70" width="15" height="20"/><rect x="70" y="65" width="20" height="25"/>
                            </svg>
                            <span class="text-[9px] font-bold text-pink-600 mt-0.5">QR VÍ ĐIỆN TỬ</span>
                        </div>
                        <div class="space-y-2 flex-1">
                            <div class="flex flex-wrap gap-2">
                                ${["MoMo", "ZaloPay", "VNPay"].map(w => `
                                    <button type="button" onclick="setEwalletProvider('${w}')" class="px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${checkoutState.ewalletProvider === w ? 'bg-pink-600 text-white border-pink-600' : 'bg-white text-gray-700 border-gray-300'}">
                                        Ví ${w}
                                    </button>
                                `).join("")}
                            </div>
                            <p class="text-xs text-gray-700">Mở ứng dụng <strong>${checkoutState.ewalletProvider}</strong> và quét mã QR bên cạnh để thanh toán số tiền <strong class="text-hue-red">${formatVND(grandTotal)}</strong>.</p>
                            <p class="text-[11px] text-emerald-700">✓ Xác nhận thanh toán tự động ngay sau khi quét mã.</p>
                        </div>
                    </div>
                `;
            } else if (method === "vietqr") {
                detailBox.innerHTML = `
                    <div class="flex flex-col sm:flex-row items-center gap-4">
                        <div class="w-28 h-28 bg-white p-2 rounded-xl border border-blue-400 shrink-0 flex flex-col items-center justify-center shadow-xs">
                            <svg class="w-20 h-20 text-blue-900" viewBox="0 0 100 100" fill="currentColor">
                                <rect x="10" y="10" width="25" height="25" fill="none" stroke="currentColor" stroke-width="6"/>
                                <rect x="17" y="17" width="11" height="11"/>
                                <rect x="65" y="10" width="25" height="25" fill="none" stroke="currentColor" stroke-width="6"/>
                                <rect x="72" y="17" width="11" height="11"/>
                                <rect x="10" y="65" width="25" height="25" fill="none" stroke="currentColor" stroke-width="6"/>
                                <rect x="17" y="72" width="11" height="11"/>
                                <rect x="42" y="12" width="14" height="14"/><rect x="42" y="42" width="16" height="16"/>
                                <rect x="12" y="45" width="22" height="10"/><rect x="65" y="42" width="23" height="14"/>
                                <rect x="45" y="68" width="12" height="22"/><rect x="68" y="68" width="22" height="22"/>
                            </svg>
                            <span class="text-[9px] font-bold text-blue-700 mt-0.5">VIETQR 24/7</span>
                        </div>
                        <div class="space-y-1 text-xs text-gray-700 flex-1">
                            <p class="font-bold text-blue-800 text-sm">Thông Tin Chuyển Khoản Ngân Hàng (VietQR)</p>
                            <p>Ngân hàng: <strong>Vietcombank - Chi nhánh Huế</strong></p>
                            <p>Số tài khoản: <strong class="text-hue-purple text-sm">1028 6868 9999</strong></p>
                            <p>Chủ tài khoản: <strong>CONG TY DAC SAN QUA CO DO HUE</strong></p>
                            <p>Số tiền: <strong class="text-hue-red text-sm">${formatVND(grandTotal)}</strong> &bull; Nội dung: <strong>QUAHUE2026</strong></p>
                        </div>
                    </div>
                `;
            } else if (method === "card") {
                detailBox.innerHTML = `
                    <div class="space-y-3">
                        <div class="flex items-center justify-between">
                            <span class="font-bold text-xs text-hue-ink">Nhập thông tin thẻ Quốc tế (Visa / Mastercard / JCB)</span>
                            <div class="flex gap-1.5 text-[10px] font-extrabold">
                                <span class="px-2 py-0.5 rounded bg-blue-900 text-white">VISA</span>
                                <span class="px-2 py-0.5 rounded bg-amber-600 text-white">MASTERCARD</span>
                                <span class="px-2 py-0.5 rounded bg-emerald-700 text-white">JCB</span>
                            </div>
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                            <input type="text" placeholder="Số thẻ: 4111 •••• •••• 1111" class="sm:col-span-3 px-3 py-2 rounded-lg bg-white border border-gray-300 focus:border-hue-purple outline-none">
                            <input type="text" placeholder="Tên in trên thẻ (NGUYEN MINH ANH)" class="sm:col-span-1 px-3 py-2 rounded-lg bg-white border border-gray-300 focus:border-hue-purple outline-none uppercase">
                            <input type="text" placeholder="Ngày hết hạn (MM/YY)" class="px-3 py-2 rounded-lg bg-white border border-gray-300 focus:border-hue-purple outline-none">
                            <input type="password" maxlength="4" placeholder="Mã CVV (3 số)" class="px-3 py-2 rounded-lg bg-white border border-gray-300 focus:border-hue-purple outline-none">
                        </div>
                    </div>
                `;
            }
            refreshIcons();
        }

        function setEwalletProvider(providerName) {
            checkoutState.ewalletProvider = providerName;
            selectPaymentMethod("ewallet");
        }

        function confirmShopeeOrder() {
            const { grandTotal } = calculateCheckoutBreakdown();
            const note = document.getElementById("checkout-seller-note").value.trim();
            const orderCode = "QCD" + Math.floor(100000 + Math.random() * 900000);

            const payNames = {
                cod: "Thanh toán khi nhận hàng (COD)",
                ewallet: `Ví điện tử ${checkoutState.ewalletProvider}`,
                vietqr: "Chuyển khoản ngân hàng (VietQR)",
                card: "Thẻ Tín dụng / Ghi nợ quốc tế"
            };

            const isUnpaid = checkoutState.paymentMethod === "vietqr";

            // Cập nhật số lượng đã bán thực tế cho từng sản phẩm trong đơn hàng
            checkoutState.items.forEach(item => {
                const product = products.find(prod => prod.id === item.id);
                if (product) {
                    product.soldCount = (product.soldCount || 0) + item.qty;
                }
            });

            const newOrder = {
                code: orderCode,
                shopName: "Đặc Sản Cố Đô Huế - Gian Hàng Chính Hãng",
                shopBadge: "Yêu thích+",
                date: new Date().toLocaleString("vi-VN"),
                statusKey: isUnpaid ? "unpaid" : "shipping",
                shippingStatusText: isUnpaid
                    ? "Chờ xác nhận chuyển khoản VietQR từ ngân hàng"
                    : "Người gửi đang chuẩn bị hàng tại TP. Huế",
                statusUpperLabel: isUnpaid ? "CHỜ THANH TOÁN" : "ĐANG VẬN CHUYỂN",
                recipient: { ...checkoutState.recipient },
                items: checkoutState.items.map(i => {
                    const p = products.find(prod => prod.id === i.id);
                    const variantLabel = i.variant || (p.variants && p.variants[0]) || p.subCategory;
                    return {
                        id: p.id,
                        name: p.name,
                        variant: `Phân loại hàng: ${variantLabel}`,
                        qty: i.qty,
                        price: p.price,
                        image: p.image
                    };
                }),
                shippingLabel: checkoutState.shippingLabel,
                paymentLabel: payNames[checkoutState.paymentMethod],
                note: note || "Không có lời nhắn",
                total: grandTotal
            };

            placedOrders.unshift(newOrder);

            if (!checkoutState.isDirectBuyNow) {
                // Nếu đặt hàng từ giỏ hàng: xóa giỏ hàng & xóa đơn nháp giỏ hàng để thay bằng đơn chính thức vừa đặt
                cart = [];
                placedOrders = placedOrders.filter(o => !o.isCartDraft);
                updateCartUI();
            }

            // Cập nhật lại lưới sản phẩm ngoài gian hàng để hiển thị số lượt "Đã bán" mới nhất
            renderShopProducts();
            updateOrdersBadge();
            closeShopeeCheckout();
            showToast(`🎉 Đặt hàng thành công! Mã đơn ${orderCode} đã được thêm vào Đơn Mua.`);
            openOrdersHistoryModal("all");
        }

        function updateOrdersBadge() {
            const badge = document.getElementById("orders-badge");
            if (badge) {
                badge.textContent = placedOrders.length;
            }
        }

        function openOrderSuccessModal(order) {
            openOrdersHistoryModal("all");
        }

        function viewOrdersFromSuccess() {
            closeOrderSuccessModal();
            openOrdersHistoryModal("all");
        }

        function closeOrderSuccessModal() {
            const modal = document.getElementById("order-success-modal");
            modal.classList.add("hidden");
            modal.classList.remove("flex");
        }

        // ==================== GIAO DIỆN ĐƠN MUA CHUẨN SHOPEE ====================
        function openOrdersHistoryModal(defaultTab = "all") {
            const modal = document.getElementById("orders-history-modal");
            modal.classList.remove("hidden");
            modal.classList.add("flex");
            switchOrderTab(defaultTab);
        }

        function switchOrderTab(tabKey) {
            activeOrderTab = tabKey;

            // Cập nhật gạch chân màu cam đỏ (#ee4d2d) chuẩn Shopee
            document.querySelectorAll(".shopee-tab-btn").forEach(btn => {
                if (btn.getAttribute("data-tab") === tabKey) {
                    btn.classList.remove("border-transparent", "text-[#222]");
                    btn.classList.add("border-[#ee4d2d]", "text-[#ee4d2d]", "font-semibold");
                } else {
                    btn.classList.remove("border-[#ee4d2d]", "text-[#ee4d2d]", "font-semibold");
                    btn.classList.add("border-transparent", "text-[#222]");
                }
            });

            renderShopeeOrdersList();
        }

        function handleOrderSearch(val) {
            orderSearchKeyword = val.trim().toLowerCase();
            const clearBtn = document.getElementById("clear-order-search");
            if (orderSearchKeyword) {
                clearBtn.classList.remove("hidden");
            } else {
                clearBtn.classList.add("hidden");
            }
            renderShopeeOrdersList();
        }

        function clearOrderSearchInput() {
            const inp = document.getElementById("shopee-order-search");
            inp.value = "";
            handleOrderSearch("");
        }

        function renderShopeeOrdersList() {
            const body = document.getElementById("orders-history-body");

            let filtered = [...placedOrders];

            // Lọc theo 7 Tab trạng thái
            if (activeOrderTab !== "all") {
                filtered = filtered.filter(ord => ord.statusKey === activeOrderTab);
            }

            // Lọc theo từ khóa tìm kiếm (Tên Shop, ID đơn hàng, Tên Sản phẩm)
            if (orderSearchKeyword) {
                filtered = filtered.filter(ord =>
                    ord.shopName.toLowerCase().includes(orderSearchKeyword) ||
                    ord.code.toLowerCase().includes(orderSearchKeyword) ||
                    ord.items.some(it => it.name.toLowerCase().includes(orderSearchKeyword))
                );
            }

            if (filtered.length === 0) {
                body.innerHTML = `
                    <div class="bg-white rounded-sm py-16 px-4 text-center shadow-2xs space-y-3">
                        <div class="w-20 h-20 rounded-full bg-gray-100 mx-auto flex items-center justify-center text-gray-400">
                            <i data-lucide="clipboard-list" class="w-10 h-10"></i>
                        </div>
                        <p class="text-sm text-[#555]">Chưa có đơn hàng nào trong mục này</p>
                        <button type="button" onclick="closeOrdersHistoryModal(); scrollToShop();" class="px-5 py-2 rounded-xs bg-[#ee4d2d] hover:bg-[#d73211] text-white text-xs font-medium transition cursor-pointer">
                            Tiếp tục mua sắm đặc sản Huế
                        </button>
                    </div>
                `;
                refreshIcons();
                return;
            }

            body.innerHTML = filtered.map(ord => `
                <div class="shadow-2xs">
                    <!-- PHẦN TRÊN THẺ ĐƠN HÀNG (HEADER SHOP + DANH SÁCH SẢN PHẨM) -->
                    <div class="bg-white px-4 sm:px-6 pt-4 pb-3 rounded-t-sm">
                        <!-- Header Shop & Trạng thái bên phải -->
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#efefef]">
                            <!-- Trái: Yêu thích+ | Tên Shop | Chat | Xem Shop -->
                            <div class="flex flex-wrap items-center gap-2">
                                <span class="px-1.5 py-0.5 rounded-[2px] bg-[#ee4d2d] text-white text-[11px] font-bold leading-none">
                                    ${ord.shopBadge || "Yêu thích+"}
                                </span>
                                <span class="font-bold text-xs sm:text-sm text-[#222]">${ord.shopName}</span>
                                <button type="button" onclick="openChatWithShop('${ord.code}')" class="px-2 py-1 rounded-[2px] bg-[#ee4d2d] hover:bg-[#d73211] text-white text-[11px] font-medium flex items-center gap-1 transition cursor-pointer">
                                    <i data-lucide="message-square-text" class="w-3 h-3"></i> Chat
                                </button>
                                <button type="button" onclick="closeOrdersHistoryModal(); scrollToShop();" class="px-2.5 py-1 rounded-[2px] bg-white hover:bg-gray-50 text-[#555] border border-[#e8e8e8] text-[11px] font-medium flex items-center gap-1 transition cursor-pointer">
                                    <i data-lucide="store" class="w-3 h-3"></i> Xem Shop
                                </button>
                                <span class="text-[11px] text-gray-400 hidden md:inline ml-1">ID: ${ord.code}</span>
                            </div>

                            <!-- Phải: Xe tải xanh ngọc + Trạng thái giao hàng + ? | TRẠNG THÁI CAM ĐỎ -->
                            <div class="flex items-center gap-2 text-xs self-end sm:self-auto">
                                <span class="text-[#26aa99] flex items-center gap-1.5 font-medium">
                                    <i data-lucide="truck" class="w-4 h-4 shrink-0"></i>
                                    <span>${ord.shippingStatusText}</span>
                                </span>
                                <span title="Cập nhật lúc: ${ord.date}" class="text-gray-400 cursor-help inline-flex items-center">
                                    <i data-lucide="help-circle" class="w-3.5 h-3.5"></i>
                                </span>
                                <span class="text-gray-200">|</span>
                                <span class="text-[#ee4d2d] font-semibold uppercase tracking-wide whitespace-nowrap">
                                    ${ord.statusUpperLabel}
                                </span>
                            </div>
                        </div>

                        <!-- Danh sách sản phẩm trong đơn -->
                        <div class="divide-y divide-[#efefef]">
                            ${ord.items.map(it => `
                                <div class="py-3.5 flex items-start justify-between gap-3 sm:gap-4">
                                    <div class="flex items-start gap-3 flex-1 min-w-0">
                                        <img src="${it.image}" alt="${it.name}" onerror="this.src='https://placehold.co/160x160/FAF7F2/4A2545?text=Hue'" class="w-20 h-20 object-cover border border-[#e8e8e8] shrink-0">
                                        <div class="min-w-0 flex-1 space-y-1">
                                            <h4 class="text-xs sm:text-sm font-medium text-[#222] line-clamp-2 leading-snug">
                                                ${it.name}
                                            </h4>
                                            <p class="text-xs text-[#757575]">${it.variant}</p>
                                            <p class="text-xs text-[#222]">x${it.qty}</p>
                                            <span class="inline-block px-1.5 py-0.5 border border-[#26aa99] text-[#26aa99] text-[10px] rounded-[2px]">
                                                Đổi ý miễn phí 15 ngày
                                            </span>
                                        </div>
                                    </div>
                                    <!-- Đơn giá màu cam đỏ duy nhất (không giá niêm yết gạch ngang) -->
                                    <div class="text-right shrink-0 self-center">
                                        <span class="text-xs sm:text-sm font-medium text-[#ee4d2d]">${formatShopeeVND(it.price)}</span>
                                    </div>
                                </div>
                            `).join("")}
                        </div>
                    </div>

                    <!-- PHẦN DƯỚI THẺ ĐƠN HÀNG (THÀNH TIỀN & CÁC NÚT HÀNH ĐỘNG SHOPEE) -->
                    <div class="bg-[#fffefb] border-t border-dotted border-[#e8e8e8] px-4 sm:px-6 py-4 rounded-b-sm space-y-4">
                        <!-- Dòng Thành tiền -->
                        <div class="flex items-center justify-end gap-2">
                            <span class="text-xs sm:text-sm text-[#222] flex items-center gap-1">
                                <i data-lucide="shield-check" class="w-4 h-4 text-[#ee4d2d]"></i> Thành tiền:
                            </span>
                            <span class="text-lg sm:text-2xl font-medium text-[#ee4d2d]">
                                ${formatShopeeVND(ord.total)}
                            </span>
                        </div>

                        <!-- Hàng nút hành động góc dưới bên phải -->
                        <div class="flex flex-wrap items-center justify-between gap-3">
                            <span class="text-[11px] text-[#757575]">
                                Mã đơn: <strong>${ord.code}</strong> &bull; ${ord.paymentLabel}
                            </span>

                            <div class="flex flex-wrap items-center justify-end gap-2.5 ml-auto">
                                ${renderShopeeOrderActions(ord)}
                            </div>
                        </div>
                    </div>
                </div>
            `).join("");

            refreshIcons();
        }

        function renderShopeeOrderActions(ord) {
            if (ord.isCartDraft) {
                return `
                    <button type="button" onclick="checkoutFromOrderDraft()" class="min-w-[150px] py-2 px-4 rounded-[2px] bg-[#ee4d2d] hover:bg-[#d73211] text-white text-xs sm:text-sm font-medium transition cursor-pointer">
                        Thanh Toán Ngay
                    </button>
                    <button type="button" onclick="cancelPendingOrder('${ord.code}')" class="min-w-[140px] py-2 px-4 rounded-[2px] bg-white hover:bg-gray-50 text-[#555] border border-[#dbdbdb] text-xs sm:text-sm font-medium transition cursor-pointer">
                        Hủy Đơn Hàng
                    </button>
                `;
            }

            if (ord.statusKey === "unpaid") {
                return `
                    <button type="button" onclick="payPendingOrder('${ord.code}')" class="min-w-[140px] py-2 px-4 rounded-[2px] bg-[#ee4d2d] hover:bg-[#d73211] text-white text-xs sm:text-sm font-medium transition cursor-pointer">
                        Thanh Toán Ngay
                    </button>
                    <button type="button" onclick="cancelPendingOrder('${ord.code}')" class="min-w-[140px] py-2 px-4 rounded-[2px] bg-white hover:bg-gray-50 text-[#555] border border-[#dbdbdb] text-xs sm:text-sm font-medium transition cursor-pointer">
                        Hủy Đơn Hàng
                    </button>
                `;
            }

            if (ord.statusKey === "shipping" || ord.statusKey === "delivering") {
                return `
                    <button type="button" onclick="confirmOrderReceived('${ord.code}')" class="min-w-[150px] py-2 px-4 rounded-[2px] bg-[#ee4d2d] hover:bg-[#d73211] text-white text-xs sm:text-sm font-medium transition cursor-pointer">
                        Đã Nhận Được Hàng
                    </button>
                    <button type="button" onclick="openChatWithShop('${ord.code}')" class="min-w-[140px] py-2 px-4 rounded-[2px] bg-white hover:bg-gray-50 text-[#555] border border-[#dbdbdb] text-xs sm:text-sm font-medium transition cursor-pointer">
                        Liên Hệ Người Bán
                    </button>
                `;
            }

            // Mặc định cho Hoàn thành / Đã hủy / Trả hàng: "Mua Lại" + "Liên Hệ Người Bán" giống ảnh mẫu
            return `
                <button type="button" onclick="buyAgainOrder('${ord.code}')" class="min-w-[140px] py-2 px-4 rounded-[2px] bg-[#ee4d2d] hover:bg-[#d73211] text-white text-xs sm:text-sm font-medium transition cursor-pointer">
                    Mua Lại
                </button>
                <button type="button" onclick="openChatWithShop('${ord.code}')" class="min-w-[140px] py-2 px-4 rounded-[2px] bg-white hover:bg-gray-50 text-[#555] border border-[#dbdbdb] text-xs sm:text-sm font-medium transition cursor-pointer">
                    Liên Hệ Người Bán
                </button>
            `;
        }

        function buyAgainOrder(orderCode) {
            const ord = placedOrders.find(o => o.code === orderCode);
            if (!ord) return;

            ord.items.forEach(it => {
                if (it.id) {
                    const existing = cart.find(c => c.id === it.id);
                    if (existing) {
                        existing.qty += it.qty;
                    } else {
                        cart.push({ id: it.id, qty: it.qty });
                    }
                }
            });

            updateCartUI();
            syncCartToDraftOrder();
            closeOrdersHistoryModal();
            toggleCartDrawer();
            showToast(`Đã thêm lại sản phẩm từ đơn ${orderCode} vào giỏ hàng!`);
        }

        function checkoutFromOrderDraft() {
            closeOrdersHistoryModal();
            if (cart.length > 0) {
                checkoutState.items = cart.map(i => ({ ...i }));
                checkoutState.isDirectBuyNow = false;
                checkoutState.voucherCode = "";
                document.getElementById("checkout-voucher-input").value = "";
                document.getElementById("applied-voucher-tag").classList.add("hidden");
                openShopeeCheckout();
            }
        }

        function confirmOrderReceived(orderCode) {
            const ord = placedOrders.find(o => o.code === orderCode);
            if (!ord) return;

            ord.statusKey = "completed";
            ord.shippingStatusText = "Giao hàng thành công";
            ord.statusUpperLabel = "HOÀN THÀNH";
            renderShopeeOrdersList();
            showToast(`Cảm ơn quý khách! Đơn hàng ${orderCode} đã chuyển sang Hoàn thành.`);
        }

        function payPendingOrder(orderCode) {
            const ord = placedOrders.find(o => o.code === orderCode);
            if (!ord) return;

            ord.statusKey = "shipping";
            ord.shippingStatusText = "Đã thanh toán - Shop đang chuẩn bị hàng tại Huế";
            ord.statusUpperLabel = "ĐANG VẬN CHUYỂN";
            renderShopeeOrdersList();
            showToast(`Thanh toán thành công đơn ${orderCode}! Shop đang đóng gói đặc sản.`);
        }

        function cancelPendingOrder(orderCode) {
            const ord = placedOrders.find(o => o.code === orderCode);
            if (!ord || ord.statusKey === "cancelled") return;

            if (ord.isCartDraft) {
                ord.isCartDraft = false;
                cart = [];
                updateCartUI();
            } else {
                // Nếu đơn hàng đã đặt thực tế trước đó bị hủy thì trừ lại số lượng đã cộng vào soldCount
                ord.items.forEach(it => {
                    const product = products.find(prod => prod.id === it.id);
                    if (product) {
                        product.soldCount = Math.max(0, (product.soldCount || 0) - it.qty);
                    }
                });
                renderShopProducts();
            }

            ord.statusKey = "cancelled";
            ord.shippingStatusText = "Đơn hàng đã được hủy theo yêu cầu người mua";
            ord.statusUpperLabel = "ĐÃ HỦY";
            renderShopeeOrdersList();
            showToast(`Đã hủy đơn hàng ${orderCode}.`);
        }

        function openChatWithShop(orderCode) {
            closeOrdersHistoryModal();
            const win = document.getElementById("chatbot-window");
            win.classList.remove("hidden");
            win.classList.add("flex");
            sendQuickChat(`Tôi cần hỗ trợ về đơn hàng ${orderCode}`);
        }

        function formatShopeeVND(amount) {
            return amount.toLocaleString("vi-VN") + "₫";
        }

        function closeOrdersHistoryModal() {
            const modal = document.getElementById("orders-history-modal");
            modal.classList.add("hidden");
            modal.classList.remove("flex");
        }

        // ==================== MODAL ĐĂNG NHẬP / ĐĂNG KÝ (SLIDE 2) ====================
        function openAuthModal() {
            const modal = document.getElementById("auth-modal");
            modal.classList.remove("hidden");
            modal.classList.add("flex");
        }

        function closeAuthModal() {
            const modal = document.getElementById("auth-modal");
            modal.classList.add("hidden");
            modal.classList.remove("flex");
        }

        function switchAuthTab(tab) {
            const loginForm = document.getElementById("login-form");
            const regForm = document.getElementById("register-form");
            const title = document.getElementById("auth-modal-title");
            const subtitle = document.getElementById("auth-modal-subtitle");

            if (tab === "register") {
                loginForm.classList.add("hidden");
                regForm.classList.remove("hidden");
                title.textContent = "ĐĂNG KÍ TÀI KHOẢN";
                subtitle.textContent = "Tạo tài khoản mua sắm đặc sản Cố đô";
            } else {
                regForm.classList.add("hidden");
                loginForm.classList.remove("hidden");
                title.textContent = "ĐĂNG NHẬP";
                subtitle.textContent = "Đăng nhập vào tài khoản của bạn";
            }
        }

        function handleLoginSubmit(e) {
            e.preventDefault();
            const username = document.getElementById("login-username").value.trim() || "Khách hàng";
            document.getElementById("auth-header-text").textContent = username;
            closeAuthModal();
            showToast(`Xin chào "${username}"! Chúc quý khách mua sắm vui vẻ.`);
        }

        function handleRegisterSubmit(e) {
            e.preventDefault();
            const fullname = document.getElementById("reg-fullname").value.trim() || "Thành viên mới";
            document.getElementById("auth-header-text").textContent = fullname;
            closeAuthModal();
            showToast(`Đăng kí thành công! Chào mừng "${fullname}".`);
        }

        // ==================== TRỢ LÝ ẢO TƯ VẤN MUA SẮM ====================
        function toggleChatbot() {
            const win = document.getElementById("chatbot-window");
            win.classList.toggle("hidden");
            win.classList.toggle("flex");
        }

        function sendQuickChat(text) {
            document.getElementById("chat-input").value = text;
            handleChatSubmit(new Event("submit"));
        }

        function handleChatSubmit(e) {
            e.preventDefault();
            const input = document.getElementById("chat-input");
            const msg = input.value.trim();
            if (!msg) return;

            const messagesEl = document.getElementById("chat-messages");
            messagesEl.innerHTML += `
                <div class="flex justify-end">
                    <div class="bg-hue-purple text-white p-3 rounded-2xl rounded-tr-none max-w-[80%] shadow-xs">${msg}</div>
                </div>
            `;
            input.value = "";
            messagesEl.scrollTop = messagesEl.scrollHeight;

            setTimeout(() => {
                let reply = "Dạ quý khách có thể di chuột vào <strong>ĐỒ ĂN, ĐỒ LƯU NIỆM, ĐỒ TRANG TRÍ</strong> trên thanh menu để xem hình ảnh minh họa từng món hoặc nhấn vào <strong>Bán chạy / Ưu đãi</strong> ạ!";
                const lower = msg.toLowerCase();
                if (lower.includes("bán chạy")) {
                    reply = "🔥 Top đặc sản bán chạy nhất hiện nay: <strong>Kẹo Mè Xửng Thiên Hương (45.000đ)</strong>, <strong>Mứt Hạt Sen Hồ Tịnh Tâm (115.000đ)</strong>, <strong>Trà Cung Đình (95.000đ)</strong> và <strong>Nón Lá Bài Thơ (135.000đ)</strong> ạ!";
                } else if (lower.includes("ưu đãi") || lower.includes("giảm")) {
                    reply = "🏷️ Khi thanh toán đơn hàng, quý khách có thể chọn ngay Voucher <strong>HUECODO10</strong> (giảm 10% giá trị đơn) hoặc mã <strong>FREESHIP</strong> (miễn phí vận chuyển) nhé!";
                } else if (lower.includes("quà") || lower.includes("biếu")) {
                    reply = "🎁 Để làm quà biếu sang trọng, quý khách nên kết hợp <strong>Trà Cung Đình + Mứt Hạt Sen + Bánh Đậu Xanh Trái Cây</strong> hoặc <strong>Hoa Sen Giấy Thanh Tiên</strong> rất ý nghĩa và đậm chất Huế ạ!";
                }

                messagesEl.innerHTML += `
                    <div class="flex gap-2.5">
                        <div class="w-7 h-7 rounded-full bg-hue-purple text-hue-goldLight flex items-center justify-center shrink-0 text-xs font-bold">Q</div>
                        <div class="bg-white p-3 rounded-2xl rounded-tl-none shadow-xs border border-hue-gold/30 text-hue-ink">${reply}</div>
                    </div>
                `;
                messagesEl.scrollTop = messagesEl.scrollHeight;
            }, 350);
        }

        // ==================== TIỆN ÍCH ====================
        function refreshIcons() {
            if (window.lucide) {
                lucide.createIcons();
            }
        }

        function toggleMobileMenu() {
            document.getElementById("mobile-menu").classList.toggle("hidden");
        }

        function toggleSearchModal() {
            const modal = document.getElementById("search-modal");
            modal.classList.toggle("hidden");
            modal.classList.toggle("flex");
        }

        function formatVND(amount) {
            return amount.toLocaleString("vi-VN") + "đ";
        }

        function showToast(message) {
            const container = document.getElementById("toast-container");
            const toast = document.createElement("div");
            toast.className = "bg-hue-purpleDark text-hue-goldLight px-4 py-3 rounded-xl shadow-2xl border border-hue-gold text-xs sm:text-sm font-medium flex items-center gap-2.5 animate-fadeIn";
            toast.innerHTML = `<i data-lucide="sparkles" class="w-4 h-4 text-hue-gold shrink-0"></i><span>${message}</span>`;
            container.appendChild(toast);
            refreshIcons();
            setTimeout(() => toast.remove(), 3200);
        }