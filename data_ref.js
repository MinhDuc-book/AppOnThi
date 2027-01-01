// Metadata các mục đề cương + Dữ liệu panel Lý thuyết nhanh & Công thức

window.MKD_TOPICS = [
  { id: "1a", group: 1, short: "1a · Đặc tính kênh", title: "1a. Đặc tính truyền thông không dây (Suy hao, nhiễu, đa đường, phổ tần)" },
  { id: "1b", group: 1, short: "1b · Ảnh hưởng kênh", title: "1b. Ảnh hưởng của đặc tính kênh lên việc gửi nhận tín hiệu" },
  { id: "1c", group: 1, short: "1c · Kỹ thuật truyền", title: "1c. Phương pháp tăng tốc & đảm bảo chất lượng (QAM, FEC, DSSS, OFDM, MIMO)" },
  { id: "2a", group: 2, short: "2a · Kiến trúc 2G–5G", title: "2a. Kiến trúc mạng di động 2G / 3G / 4G / 5G & Mạng tổ ong" },
  { id: "2b", group: 2, short: "2b · Đa truy cập 2G–5G", title: "2b. Dồn kênh, phân kênh & truy cập môi trường 2G / 3G / 4G / 5G" },
  { id: "2c", group: 2, short: "2c · Hỗ trợ di động", title: "2c. Quản lý vị trí, Paging & Chuyển giao (Handover)" },
  { id: "3a", group: 3, short: "3a · Kiến trúc WiFi", title: "3a. Kiến trúc mạng WiFi (BSS/ESS, Scan, Roaming, 4 địa chỉ MAC)" },
  { id: "3b", group: 3, short: "3b · CSMA/CA & RTS/CTS", title: "3b. Truy cập CSMA/CA, Backoff, Nút ẩn/lộ & RTS/CTS" },
  { id: "3c", group: 3, short: "3c · Tiết kiệm pin WiFi", title: "3c. Cơ chế tiết kiệm năng lượng (Power Save Mode: TIM, PS-Poll, DTIM)" }
];

window.MKD_THEORY = [
  {
    topic: "1a",
    title: "Có dây vs Không dây & Phổ tần số",
    points: [
      "Mạng có dây cách ly tín hiệu trong dây (ổn định, ít lỗi, thêm dây = tăng dung lượng). Mạng không dây là môi trường chia sẻ, phát quảng bá, biến thiên động; thêm liên kết làm tăng nhiễu.",
      "Phổ cấp phép (Licensed — 2G–5G): độc quyền, ít nhiễu, đắt. Phổ miễn phép (Unlicensed/ISM — 2.4/5/6 GHz cho WiFi/BT): dùng chung, dễ nhiễu chéo.",
      "Tần số càng cao → băng thông rộng hơn, ăng-ten nhỏ hơn, nhưng suy hao mạnh hơn, xuyên tường kém hơn, vùng phủ ngắn hơn và fading nhanh hơn.",
      "Độ lợi ăng-ten (Gain) đo TÍNH ĐỊNH HƯỚNG (gom năng lượng về 1 hướng), KHÔNG phải khuếch đại tạo thêm năng lượng."
    ]
  },
  {
    topic: "1a",
    title: "Suy hao, 3 hiện tượng vật lý, Nhiễu & Đa đường",
    points: [
      "3 hiện tượng thực tế: Phản xạ (bề mặt phẳng >> λ), Nhiễu xạ (bẻ cong quanh cạnh sắc lớn), Tán xạ (vật nhỏ hơn hoặc cỡ λ).",
      "Các loại nhiễu: Nhiễu nhiệt (nội tại mạch, trải đều phổ), Nhiễu nhân tạo (lò vi sóng, động cơ), Can nhiễu đồng kênh / kênh kề, và Nhiễu liên ký tự (ISI do đa đường).",
      "Đa đường: các tia phản xạ cộng pha (ΔL = kλ → tăng cường) hoặc ngược pha (ΔL = (k + ½)λ → triệt tiêu tạo deep fade).",
      "4 loại Fading: Slow (khoảng cách/che khuất) vs Fast (đa đường + di chuyển); Flat (kênh hẹp, suy giảm đều) vs Frequency-Selective (kênh rộng, tạo hố notch). Rician (có LOS, trong nhà) vs Rayleigh (không LOS, phố đô thị)."
    ]
  },
  {
    topic: "1b",
    title: "Tác động lên tín hiệu vật lý & các tầng trên",
    points: [
      "3 hư hại cốt lõi: (1) Suy hao giảm SNR & thu hẹp vùng phủ; (2) Fading sâu gây LỖI CỤM (burst error); (3) Đa đường gây ISI chặn trần tốc độ symbol.",
      "Méo chòm sao (S_R = S_T·C + N): bậc điều chế càng cao điểm càng sít → càng dễ giải mã nhầm (đánh đổi tốc độ bit vs tỷ lệ lỗi).",
      "Lên tầng MAC: phá vỡ CSMA/CD vì suy hao 60–100 dB không nghe được đụng độ khi đang phát; xuất hiện Nút ẩn & Nút lộ.",
      "Lên tầng Giao vận/Mạng: TCP dễ nhầm mất gói không dây là nghẽn mạng → tự giảm tốc; di động có thể làm đổi IP."
    ]
  },
  {
    topic: "1c",
    title: "Điều chế đa mức, QAM, FEC/Interleaving & Diversity",
    points: [
      "2 cách tăng tốc bit: tăng số mức M (giữ băng thông nhưng điểm sít → dễ lỗi) vs rút ngắn symbol T_s (giữ khoảng cách nhưng tốn băng thông + dễ ISI).",
      "QAM đổi đồng thời biên độ + pha (2 chiều) → cùng M và năng lượng, khoảng cách điểm xa nhất so với ASK (1 tia) và PSK (1 vòng tròn).",
      "FEC (sửa lỗi tiến) thêm bit dư để bên thu tự sửa ngay; Interleaving KHÔNG tự sửa lỗi mà xáo trộn để biến LỖI CỤM thành lỗi rải rác cho FEC sửa (đánh đổi độ trễ); HARQ giữ gói lỗi cộng gộp với lần phát lại.",
      "Phân tập không gian: đặt ăng-ten cách ≥ λ/2; MRC nhân liên hợp phức h* để đồng pha và cộng theo trọng số SNR."
    ]
  },
  {
    topic: "1c",
    title: "Trải phổ (FHSS/DSSS/CDMA), OFDM & MIMO",
    points: [
      "DSSS: nhân bit gốc với chuỗi chip tốc độ cao làm trải rộng phổ; máy thu nhân lại đúng mã đồng bộ → tín hiệu gốc co hẹp lại, còn nhiễu băng hẹp bị nhân 1 lần nên trải loãng ra rồi bị bộ lọc cắt bỏ.",
      "CDMA: nhiều user phát chung tần số/thời gian với mã trực giao; giới hạn mềm, gặp vấn đề gần–xa → bắt buộc điều khiển công suất.",
      "OFDM: chia băng rộng thành nhiều sóng mang con hẹp trực giao → (1) chống fading chọn lọc (flat fading), (2) kéo dài symbol + Cyclic Prefix chống ISI, (3) chồng phổ không cần guard band (~50% phổ). Nhược: PAPR cao.",
      "MIMO: tận dụng môi trường ĐA ĐƯỜNG phong phú (các đường truyền không tương quan để giải hệ phương trình tách luồng) → tăng tốc TUYẾN TÍNH (N·B·log₂(1+r)) vượt xa Diversity (chỉ tăng theo log). MU-MIMO phát song song nhiều user nhưng hạn chế triệt nhiễu phía thu."
    ]
  },
  {
    topic: "2a",
    title: "Mạng tổ ong & Tiến hóa kiến trúc 2G → 5G",
    points: [
      "Thu nhỏ cell (Cell Splitting): tăng F² lần trạm & dung lượng, giảm công suất phát (đỡ pin/nhiễu), nhưng tăng mạnh tần suất Handover và chi phí hạ tầng.",
      "2G (GSM): 2 tầng (BTS+BSC) + lõi chuyển mạch kênh (MSC) cho thoại + SIM tách định danh + chuẩn hóa giao diện (Um, Abis, A) dùng nhiều hãng.",
      "3G (UMTS): giữ lõi thoại + xây thêm lõi gói song song (SGSN/GGSN) → cồng kềnh; RNC nối nhau qua Iur làm Soft Handover nhưng gây trễ.",
      "4G (LTE): bỏ lõi kênh → All-IP (VoLTE/IMS); bỏ RNC làm phẳng RAN (eNodeB nối X2) → giảm trễ, lập lịch nhanh; tách Điều khiển (MME) & Dữ liệu (SGW/PGW).",
      "5G: phục vụ 3 lớp eMBB / URLLC / mMTC; lõi dịch vụ phần mềm SBA (AMF, SMF, 1 cổng UPF), Network Slicing, Edge Computing (MEC) đưa UPF ra biên giảm trễ, tách gNB thành RU–DU–CU."
    ]
  },
  {
    topic: "2b",
    title: "Đa truy cập 2G / 3G / 4G / 5G",
    points: [
      "Mạng di động dùng truy cập theo lập lịch (trạm gốc cấp tài nguyên) — khác WiFi truy cập ngẫu nhiên CSMA/CA.",
      "2G GSM: FDD + FDMA (N=7) + TDMA (8 khe, UL lệch 3 khe để không thu phát cùng lúc), GMSK biên độ đều tiết kiệm pin.",
      "3G WCDMA: FDD + CDMA băng rộng 5 MHz (N=1); Spreading code tách user trong cell & chỉnh tốc độ, Scrambling code phân biệt các cell/UE. HSPA+ thêm: lập lịch nhanh, AMC 64-QAM, HARQ, MIMO, ghép sóng mang.",
      "4G LTE: DL dùng OFDMA (lập lịch chọn lọc tần số), UL dùng SC-FDMA (giảm PAPR tiết kiệm pin); hỗ trợ cả FDD & TDD; Proportional Fair scheduler; N=1 + ICIC qua X2.",
      "5G NR: OFDM + mmWave (rất rộng nhưng tầm ngắn), Massive MIMO & Beamforming, lưới linh hoạt + mini-slot (giảm trễ), BWP tiết kiệm pin, mã LDPC (dữ liệu) & Polar (điều khiển)."
    ]
  },
  {
    topic: "2c",
    title: "Hỗ trợ di động: Quản lý vị trí, Paging & Handover",
    points: [
      "Theo dõi máy rỗi theo vùng (LA ở 2G/3G, TA ở 4G/5G) cân bằng giữa chi phí cập nhật vị trí và chi phí tìm gọi (Paging).",
      "Giữ IP khi di chuyển (4G/5G): PGW/UPF giữ cố định IP; SGW/UPF làm điểm neo di động, đổi trạm chỉ đổi đầu cuối đường hầm GTP. 5G thêm trạng thái RRC_INACTIVE ngủ nhẹ đánh thức cực nhanh.",
      "4 chiến lược Handover: (1) S_B > S_A (bị Ping-pong), (2) + Threshold (vẫn có thể Ping-pong), (3) + Hysteresis S_B − S_A > H (triệt tiêu Ping-pong), (4) Kết hợp cả hai (thực tế nhất).",
      "Soft Handover (3G, qua Iur): nối trước ngắt sau, mượt & macro-diversity nhưng tốn gấp đôi tài nguyên. Hard Handover (2G, 4G/5G): ngắt trước nối sau, 4G/5G chuyển tiếp gói chưa ACK qua X2/Xn để tránh mất dữ liệu."
    ]
  },
  {
    topic: "3a",
    title: "Kiến trúc WiFi, Quét kênh, Roaming & 4 địa chỉ MAC",
    points: [
      "Infrastructure Mode (qua AP làm cầu nối ra mạng có dây) là chuẩn thực tế; BSS (1 AP + STA), DS (Ethernet nối AP), ESS (nhiều BSS chung DS). 1 AP phát nhiều SSID gắn VLAN riêng (tốn airtime cho mỗi luồng Beacon).",
      "5 bước gia nhập: Scan → Select → Associate → DHCP (IP, subnet prefix, gateway) → Authenticate.",
      "Passive Scan (nghe Beacon: chậm, không tốn lưu lượng phát) vs Active Scan (gửi Probe Request: nhanh hơn, tốn airtime).",
      "Roaming trong 1 ESS: chỉ lặp 3 bước đầu, giữ nguyên IP; Roaming giữa 2 ESS: lặp cả 5 bước, đổi IP → ngắt cuộc gọi.",
      "Khung 802.11 có 3–4 địa chỉ MAC (ADDR 1, 2 cho chặng vô tuyến hiện tại; ADDR 3, 4 cho đích/nguồn cuối) dựa vào cờ To DS / From DS."
    ]
  },
  {
    topic: "3b",
    title: "CSMA/CA, Backoff, Nút ẩn/lộ & RTS/CTS",
    points: [
      "WiFi không dùng được CSMA/CD vì tín hiệu phát át tín hiệu thu 60–100 dB → không nghe được đụng độ, bắt buộc xác nhận bằng ACK.",
      "SIFS < DIFS: mọi khung mới chờ DIFS (công bằng), còn ACK/CTS chỉ chờ SIFS để đi ra trước mọi trạm tranh chấp → DATA + ACK là giao dịch nguyên tử.",
      "Random Backoff: chọn ngẫu nhiên trong [0, CW], đóng băng (freeze) khi kênh bận, nhân đôi CW (Binary Exponential Backoff: 15 → 31 → ... → 1023) khi mất ACK để thích nghi nghẽn.",
      "Nút ẩn (không nghe thấy nhau → đụng độ hủy khung): sửa bằng RTS/CTS + VCS/NAV (nút ẩn nghe được CTS từ B → nạp Duration vào NAV và im lặng; tốn 4 lượt truyền). Nút lộ (nghe thấy nhau → ngừng phát oan giảm thông lượng): chấp nhận bỏ qua.",
      "PLCP Header phát tốc độ thấp nhất (6 Mbps) để tầm nghe xa hơn (~3.7×) & tương thích ngược chuẩn cũ."
    ]
  },
  {
    topic: "3c",
    title: "Cơ chế tiết kiệm năng lượng (Power Save Mode — PSM)",
    points: [
      "Idle Receive (mở radio nghe/giải mã mọi khung chỉ để kiểm tra địa chỉ đích) là nguyên nhân chính gây hao pin. Phát thì dễ (tự dậy), nhận mới khó (AP không tự đánh thức được máy ngủ).",
      "Unicast: STA bật cờ Power Management = 1 báo ngủ → AP đệm gói → gắn TIM (danh sách máy ngủ có dữ liệu chờ) vào Beacon định kỳ → STA thức dậy nghe Beacon, thấy tên mình thì gửi PS-Poll lấy gói (cờ More Data nếu còn gói).",
      "Broadcast/Multicast: AP phát DTIM sau mỗi vài chu kỳ Beacon → mọi trạm ngủ đều phải thức dậy ở chu kỳ DTIM để nhận gói quảng bá.",
      "Đánh đổi: tiết kiệm pin rất hiệu quả (bật mặc định) nhưng làm tăng độ trễ nhận gói."
    ]
  }
];

window.MKD_FORMULAS = [
  {
    group: "Sóng & Ăng-ten",
    title: "Bước sóng, Chu kỳ & Kích thước ăng-ten",
    formula: "λ = c / f &nbsp;&nbsp;|&nbsp;&nbsp; T = 1 / f &nbsp;&nbsp;|&nbsp;&nbsp; d_ant ≥ λ / 2",
    vars: "c = 3×10⁸ m/s; f (Hz); λ (m). Lưỡng cực nửa sóng L = λ/2; Marconi L = λ/4.",
    tip: "Bẫy hay nhớ: 5 GHz có λ/2 = 3 cm (rất dễ đặt nhiều ăng-ten MIMO trên điện thoại), 900 MHz có λ/2 ≈ 16.7 cm."
  },
  {
    group: "Điều chế & Dung lượng",
    title: "Đa mức, Nyquist, Shannon & Tọa độ I/Q",
    formula: "R_b = R_s · log₂M &nbsp;&nbsp;|&nbsp;&nbsp; C = B · log₂(1 + SNR) &nbsp;&nbsp;|&nbsp;&nbsp; C_Nyquist = 2B · log₂M",
    vars: "M: số mức (k = log₂M bit/symbol); R_s = 1/T_s (baud); B (Hz). I = A·cosθ, Q = A·sinθ. M-PSK: d_min = 2A·sin(π/M).",
    tip: "BẪY SỐ 1: SNR trong Shannon là TỶ SỐ TUYẾN TÍNH (SNR = 10^(SNR_dB/10)), tuyệt đối không thay trực tiếp số dB vào!"
  },
  {
    group: "Suy hao & dB",
    title: "Suy hao không gian tự do (Friis) & Môi trường thực tế",
    formula: "L_FS = (4πfd / c)² &nbsp;&nbsp;|&nbsp;&nbsp; L_path(dB) = 20·log₁₀(f) + 10·n·log₁₀(d) − 147.56",
    vars: "f đổi ra Hz, d đổi ra m; n = 2 (không gian tự do), 2.7–3.5 (đô thị), 4–6 (trong nhà). Dạng bước sóng: −20·log₁₀(λ) + 20·log₁₀(d) + 21.98.",
    tip: "BẪY: Theo λ là +21.98 (không phải −21.98); môi trường thực tế CHỈ thay d² → dⁿ (không mũ n cho f); so sánh 2 tần số nhớ bình phương (f₂/f₁)²."
  },
  {
    group: "Suy hao & dB",
    title: "Quy đổi dB / dBW / dBm & Link Budget",
    formula: "P_dBm = P_dBW + 30 &nbsp;&nbsp;|&nbsp;&nbsp; P_r = P_t + G_t + G_r − L_path",
    vars: "0 dBW = 1 W = +30 dBm; 3 dB ≈ ×2, 10 dB = ×10. Budget = P_t − Sensitivity (đơn vị dB); Margin = P_r − Sensitivity ≥ 0 dB.",
    tip: "BẪY: Nhớ cộng đủ cả G_t và G_r; đơn vị Budget và Margin luôn là dB (không phải W). Công suất dùng 10·log₁₀, chỉ điện áp mới dùng 20·log₁₀."
  },
  {
    group: "Đa đường & MIMO",
    title: "Giao thoa đa đường & Dung lượng MIMO vs Diversity",
    formula: "Cộng hưởng: ΔL = kλ &nbsp;|&nbsp; Triệt tiêu: ΔL = (k + ½)λ &nbsp;|&nbsp; C_MIMO = N · B · log₂(1 + r)",
    vars: "SISO: B·log₂(1+r); Diversity 1×N: B·log₂(1+rN); Diversity N×N: B·log₂(1+rN²); MIMO N×N tăng tuyến tính theo N. Số luồng tối đa = min(N, M).",
    tip: "Ý thi cực đắt: Diversity nhốt N bên trong hàm log₂ (tăng chậm), còn MIMO đưa N ra ngoài log₂ (tăng tuyến tính)."
  },
  {
    group: "CDMA & OFDM",
    title: "Giải mã tương quan CDMA & Tham số OFDM",
    formula: "S_u(d) = Σ (d_i · c_i) &nbsp;&nbsp;|&nbsp;&nbsp; Δf = B / N &nbsp;&nbsp;|&nbsp;&nbsp; T_useful = 1 / Δf &nbsp;&nbsp;|&nbsp;&nbsp; Δd_max = c · T_CP",
    vars: "CDMA: +k → bit 1, −k → bit 0, 0 → người dùng khác trực giao. OFDM WiFi 20 MHz: N=64, Δf=312.5 kHz, T=3.2 µs; LTE: Δf=15 kHz, T=66.7 µs, CP=4.7 µs (~1.41 km).",
    tip: "Chia B đi N lần → T_useful dài gấp N lần (chống ISI). Số sóng mang rơi vào notch ≈ W_notch / Δf."
  },
  {
    group: "Mạng tổ ong",
    title: "Lục giác, Tái sử dụng tần số & Chia cell",
    formula: "d = √3·R &nbsp;|&nbsp; N = I² + J² + IJ &nbsp;|&nbsp; D/R = √(3N) &nbsp;|&nbsp; k = K / N",
    vars: "N hợp lệ: 1, 3, 4, 7, 9, 12, 13, 16, 19... Chia cell giảm R đi F lần → số trạm tăng F² lần, công suất giảm F⁴ lần (F=2 giảm 12 dB). Chia 1 thành 7: R' = R/√7.",
    tip: "Tăng N → giảm nhiễu đồng kênh (D tăng theo √N) nhưng giảm kênh/cell (k = K/N)."
  },
  {
    group: "Mạng tổ ong",
    title: "Lưu lượng Erlang & Công thức Erlang B",
    formula: "A = λ · h &nbsp;&nbsp;|&nbsp;&nbsp; C_carried = A(1 − P) &nbsp;&nbsp;|&nbsp;&nbsp; P = (A^N / N!) / Σ_{x=0..N} (A^x / x!)",
    vars: "A: cường độ lưu lượng (Erlang); λ: tốc độ cuộc gọi đến; h: thời lượng trung bình 1 cuộc gọi; N: số kênh; P: xác suất bị chặn.",
    tip: "BẪY: λ và h BẮT BUỘC đổi về cùng đơn vị thời gian (cùng phút hoặc cùng giờ) trước khi nhân!"
  },
  {
    group: "3G / 4G / 5G",
    title: "Spreading Factor 3G, Resource Block 4G & Numerology 5G",
    formula: "3G: SF = 3.84 Mcps / R_s &nbsp;|&nbsp; 4G: 1 RB = 180 kHz × 0.5 ms &nbsp;|&nbsp; 5G: Δf = 15·2^μ kHz, T_slot = 1/2^μ ms",
    vars: "3G: SF lớn cho thoại, SF nhỏ cho dữ liệu nhanh. 4G: 12 subcarriers × 15 kHz = 180 kHz, 7 symbols = 0.5 ms. 5G: 1 slot luôn = 14 symbols.",
    tip: "5G tăng Δf lên 120 kHz (μ=3) giúp T_slot giảm từ 1 ms xuống 0.125 ms → giảm độ trễ cho URLLC."
  },
  {
    group: "WiFi 802.11",
    title: "Ngân sách thời gian CSMA/CA, CW & Tầm phủ PLCP",
    formula: "DIFS = SIFS + 2·Slot &nbsp;|&nbsp; CW_m = min(2^m(CW_min+1)−1, CW_max) &nbsp;|&nbsp; R₁/R₂ = 10^(ΔS / 10n)",
    vars: "802.11a/g: Slot = 9 µs, SIFS = 16 µs → DIFS = 34 µs; CW: 15 → 31 → 63 → ... → 1023. Duration(DATA) = SIFS + T_ACK.",
    tip: "PLCP Header (−82 dBm) nhạy hơn dữ liệu 54 Mbps (−65 dBm) 17 dB → tầm nghe rộng gấp 10^(17/30) ≈ 3.7 lần (với n=3)."
  }
];
