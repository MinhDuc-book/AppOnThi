// Ngân hàng 50 câu Trắc nghiệm ôn thi Mạng không dây INT3303 (phủ đủ 1a – 3c)

window.MKD_MCQ = [
  // ===== 1a: Đặc tính truyền thông không dây (6 câu) =====
  {
    id: "m01", topic: "1a",
    question: "Khẳng định nào sau đây ĐÚNG về độ lợi ăng-ten (Antenna Gain)?",
    options: [
      "Ăng-ten có độ lợi cao sẽ tự khuếch đại tạo thêm công suất điện từ so với công suất cấp vào.",
      "Độ lợi ăng-ten đo tính định hướng: tập trung năng lượng mạnh hơn về một hướng và yếu đi ở các hướng khác.",
      "Độ lợi ăng-ten khi phát luôn lớn hơn độ lợi của chính ăng-ten đó khi thu.",
      "Ăng-ten đẳng hướng (isotropic) có độ lợi bằng 10 dB theo mọi hướng."
    ],
    answer: 1,
    hint: "Nhớ quy tắc bảo toàn năng lượng và tính thuận nghịch (Reciprocity) của ăng-ten.",
    explanation: "Ăng-ten là phần tử thụ động, không tạo thêm năng lượng. Gain chỉ đo mức độ tập trung năng lượng theo hướng so với ăng-ten đẳng hướng (0 dB). Do tính thuận nghịch, G_t = G_r với cùng 1 ăng-ten."
  },
  {
    id: "m02", topic: "1a",
    question: "Cùng khoảng cách truyền và cùng ăng-ten trong không gian tự do, nếu chuyển từ 2.4 GHz sang 5 GHz thì suy hao đường truyền thay đổi thế nào?",
    options: [
      "Giảm khoảng 2 lần vì bước sóng ngắn hơn.",
      "Tăng khoảng 2.08 lần (tỷ lệ thuận với f).",
      "Tăng khoảng 4.34 lần (tỷ lệ thuận với f²).",
      "Không đổi vì chỉ phụ thuộc khoảng cách d."
    ],
    answer: 2,
    hint: "Xem bậc lũy thừa của tần số f trong phương trình suy hao không gian tự do Friis.",
    explanation: "L_FS = (4πfd/c)² tỷ lệ với f². Do đó L(5G)/L(2.4G) = (5/2.4)² ≈ 4.34 lần (~6.4 dB). Bẫy hay sai là quên bình phương!"
  },
  {
    id: "m03", topic: "1a",
    question: "Trong môi trường truyền thực tế, hiện tượng sóng điện từ gặp các vật thể có kích thước NHỎ HƠN hoặc cỡ bước sóng λ (như tán cây, cột đèn) và bị phân tán ra nhiều hướng gọi là gì?",
    options: ["Phản xạ (Reflection)", "Nhiễu xạ (Diffraction)", "Tán xạ (Scattering)", "Hấp thụ khí quyển"],
    answer: 2,
    hint: "So sánh kích thước vật cản với bước sóng λ trong 3 cơ chế: lớn hơn nhiều, cạnh sắc, hay nhỏ hơn/cỡ λ.",
    explanation: "Phản xạ xảy ra trên bề mặt phẳng >> λ; Nhiễu xạ là uốn cong quanh cạnh sắc vật cản lớn; Tán xạ xảy ra khi vật có kích thước nhỏ hơn hoặc cỡ λ."
  },
  {
    id: "m04", topic: "1a",
    question: "Vì sao một hành lang thẳng trong tòa nhà có thể có hệ số mũ suy hao n ≈ 1.6 – 1.8 (nhỏ hơn cả không gian tự do n = 2)?",
    options: [
      "Vì không khí trong hành lang không chứa nhiễu nhiệt.",
      "Vì hai bức tường hành lang đóng vai trò như ống dẫn sóng, giữ năng lượng không tỏa ra mọi phía.",
      "Vì sóng WiFi trong nhà không bị phản xạ.",
      "Vì tốc độ ánh sáng trong hành lang lớn hơn ngoài trời."
    ],
    answer: 1,
    hint: "Suy nghĩ xem năng lượng sóng ở không gian mở tỏa ra theo hình cầu, còn trong hành lang thì sao?",
    explanation: "Trong không gian trống, sóng tỏa theo mặt cầu (d²). Trong hành lang thẳng, các tia phản xạ từ tường/trần bị gom dọc theo hành lang như ống dẫn sóng nên suy hao chậm hơn cả n = 2."
  },
  {
    id: "m05", topic: "1a",
    question: "Hai tia sóng đa đường truyền tới máy thu sẽ TRIỆT TIÊU lẫn nhau (ngược pha hoàn toàn) khi hiệu quãng đường ΔL bằng bao nhiêu?",
    options: ["k · λ", "(k + 1/2) · λ", "k · λ / 4", "2k · λ"],
    answer: 1,
    hint: "Hai sóng sin ngược pha nhau khi lệch nhau nửa chu kỳ (180°).",
    explanation: "Lệch pha 180° ứng với hiệu quãng đường (k + 1/2)λ → hai sóng triệt tiêu nhau gây deep fade. Còn ΔL = kλ là cùng pha (cộng hưởng tăng cường)."
  },
  {
    id: "m06", topic: "1a",
    question: "Mô hình thống kê fading nào phù hợp nhất cho đường phố đô thị dày đặc nhà cao tầng, nơi KHÔNG có tia truyền thẳng (LOS) chủ đạo?",
    options: ["Rician Fading", "Rayleigh Fading", "Flat Shadowing", "Gaussian Thermal Fading"],
    answer: 1,
    hint: "Nhớ phân biệt: 1 mô hình có tia LOS trội (hệ số K), 1 mô hình chỉ gồm các tia tán xạ.",
    explanation: "Rayleigh mô tả môi trường không có tia LOS chủ đạo (đường phố đô thị); Rician mô tả môi trường có tia LOS trội cộng các tia phản xạ (thường trong nhà)."
  },

  // ===== 1b: Ảnh hưởng lên gửi nhận tín hiệu (5 câu) =====
  {
    id: "m07", topic: "1b",
    question: "Hậu quả đặc trưng nhất mà một đợt Fading sâu (deep fade) kéo dài vài mili-giây gây ra trên chuỗi bit thu được là gì?",
    options: [
      "Lỗi bit phân bố hoàn toàn ngẫu nhiên, độc lập từng bit lẻ tẻ.",
      "Lỗi cụm (burst errors) làm hỏng hàng loạt bit liên tiếp nhau.",
      "Chỉ làm chậm tốc độ đồng hồ CPU của máy thu.",
      "Không gây lỗi bit nếu tăng kích thước ăng-ten."
    ],
    answer: 1,
    hint: "Trong vài mili-giây kênh bị sụt sâu, có bao nhiêu bit đang bay qua?",
    explanation: "Một hố fading sâu kéo dài vài ms sẽ phá hủy toàn bộ chuỗi dài các bit truyền trong khoảng thời gian đó (burst errors). Tăng kích thước ăng-ten chữa path loss chứ không chữa được fading sâu."
  },
  {
    id: "m08", topic: "1b",
    question: "Khi tăng tốc độ truyền symbol (rút ngắn thời lượng 1 symbol T_s) trong một căn phòng nhiều phản xạ, hiện tượng nào trở nên nghiêm trọng hơn?",
    options: [
      "Nhiễu liên ký tự (ISI) vì độ trễ phản xạ của phòng không giảm theo T_s.",
      "Suy hao không gian tự do tăng gấp đôi.",
      "Hiệu ứng Doppler giảm về 0.",
      "Tỷ số PAPR giảm về 0 dB."
    ],
    answer: 0,
    hint: "So sánh thời lượng symbol T_s với độ trải trễ (delay spread) cố định của căn phòng.",
    explanation: "Độ trễ phản xạ phụ thuộc hình học phòng nên không giảm; khi T_s ngắn đi, phần tia phản xạ đến muộn tràn sang symbol kế tiếp chiếm tỷ lệ ngày càng lớn → ISI tăng mạnh và đặt trần cho tốc độ symbol."
  },
  {
    id: "m09", topic: "1b",
    question: "Trong mô hình kênh số phức S_R = S_T · C + N, tác động của kênh truyền C lên một điểm trên biểu đồ chòm sao QAM là gì?",
    options: [
      "Chỉ thay đổi tần số sóng mang, không ảnh hưởng biên độ hay pha.",
      "Làm co/giãn biên độ và xoay góc pha của điểm chòm sao, cộng thêm độ tán mờ do nhiễu N.",
      "Chỉ dịch chuyển các điểm của bit 0 mà giữ nguyên bit 1.",
      "Tự động giảm số lượng điểm trên chòm sao xuống một nửa."
    ],
    answer: 1,
    hint: "C = (A_c, α_c) là một số phức gồm độ lớn và góc pha.",
    explanation: "Nhân với số phức C làm biên độ nhân thêm A_c (thường suy giảm) và pha cộng thêm α_c (xoay điểm), cộng nhiễu N làm điểm lệch khỏi vị trí gốc. Chòm sao càng dày càng dễ giải mã nhầm sang điểm lân cận."
  },
  {
    id: "m10", topic: "1b",
    question: "Mất gói do lỗi đường truyền không dây thường gây tác động tiêu cực gì lên giao thức TCP ở tầng Giao vận?",
    options: [
      "TCP bỏ qua gói mất và không bao giờ truyền lại.",
      "TCP hiểu nhầm mất gói không dây là dấu hiệu nghẽn mạng nên tự động giảm cửa sổ tắc nghẽn (bóp tốc độ truyền).",
      "TCP tự đổi tần số WiFi từ 2.4 GHz sang 5 GHz.",
      "TCP chuyển sang chế độ chuyển mạch kênh."
    ],
    answer: 1,
    hint: "TCP được thiết kế ban đầu cho mạng có dây, nơi mất gói hầu như chỉ do nghẽn router.",
    explanation: "Trên mạng có dây, tỷ lệ lỗi vật lý cực thấp nên TCP mặc định hễ mất gói là do tắc nghẽn và giảm mạnh tốc độ phát — trên không dây điều này làm giảm oan thông lượng."
  },
  {
    id: "m11", topic: "1b",
    question: "Một tín hiệu băng rộng (ví dụ 20 MHz đơn sóng mang) dễ gặp loại fading nào hơn so với tín hiệu băng hẹp?",
    options: [
      "Flat Fading (fading phẳng)",
      "Frequency-Selective Fading (fading chọn lọc tần số)",
      "Chỉ gặp Slow Fading",
      "Không bị ảnh hưởng bởi fading"
    ],
    answer: 1,
    hint: "Băng thông tín hiệu càng rộng thì càng dễ quét trúng một 'hố' (notch) trên đáp ứng tần số kênh.",
    explanation: "Khi băng thông tín hiệu rộng hơn băng thông kết hợp của kênh, một số tần số rơi vào hố triệt tiêu trong khi các tần số khác bình thường → Frequency-Selective Fading làm méo nặng tín hiệu."
  },

  // ===== 1c: Phương pháp tăng tốc & đảm bảo chất lượng (10 câu) =====
  {
    id: "m12", topic: "1c",
    question: "Với cùng số mức M = 16 và cùng năng lượng trung bình, vì sao 16-QAM chống nhiễu tốt hơn hẳn 16-ASK và 16-PSK?",
    options: [
      "Vì 16-QAM dùng 16 tần số sóng mang khác nhau.",
      "Vì 16-QAM kết hợp đồng thời biên độ và pha, rải điểm ra cả 2 chiều nên khoảng cách cực tiểu giữa 2 điểm lớn nhất.",
      "Vì 16-QAM không cần đồng bộ pha ở máy thu.",
      "Vì 16-QAM chỉ gửi 2 bit mỗi symbol."
    ],
    answer: 1,
    hint: "So sánh hình học chòm sao: 16-ASK nằm trên 1 tia, 16-PSK nằm trên 1 đường tròn, 16-QAM nằm trên lưới 2D.",
    explanation: "16-ASK và 16-PSK đều ép 16 điểm vào 1 chiều duy nhất nên các điểm rất sít nhau; 16-QAM trải điểm đều ra 2 chiều (I và Q) nên khoảng cách nhỏ nhất lớn nhất → khó bị nhiễu đẩy nhầm sang điểm kề."
  },
  {
    id: "m13", topic: "1c",
    question: "Một kênh không dây có băng thông B = 10 MHz và SNR = 10 dB. Theo định lý Shannon, dung lượng tối đa xấp xỉ bao nhiêu?",
    options: [
      "10 × log₂(1 + 10) ≈ 34.6 Mbps",
      "10 × log₂(1 + 100) ≈ 66.6 Mbps",
      "20 × log₂(10) ≈ 66.4 Mbps",
      "10 × 10 = 100 Mbps"
    ],
    answer: 0,
    hint: "Đổi SNR = 10 dB sang tỷ số tuyến tính: 10^(10/10) = 10!",
    explanation: "SNR tuyến tính = 10^(10/10) = 10. Thay vào C = B·log₂(1 + SNR) = 10·log₂(11) ≈ 34.59 Mbps. (Chú ý: trùng hợp ở 10 dB thì tuyến tính = 10; nếu 20 dB thì tuyến tính là 100 chứ không phải 20!)."
  },
  {
    id: "m14", topic: "1c",
    question: "Phát biểu nào ĐÚNG về vai trò của Đan xen khối (Block Interleaving)?",
    options: [
      "Interleaving tự phát hiện và sửa được tối đa 50% bit lỗi mà không cần mã FEC.",
      "Interleaving không tự sửa lỗi; nó chỉ xáo trộn thứ tự truyền để rải lỗi cụm thành lỗi lẻ tẻ cho FEC sửa, đánh đổi bằng độ trễ.",
      "Interleaving giúp giảm độ trễ truyền gói xuống một nửa.",
      "Interleaving chỉ dùng để ngăn nghe lén."
    ],
    answer: 1,
    hint: "Thử tưởng tượng nếu tắt FEC đi mà chỉ bật Interleaving thì bit lỗi có tự khỏi không?",
    explanation: "Interleaving chỉ phân bổ lại vị trí hư hại của lỗi cụm sang nhiều khối khác nhau để FEC bên dưới sửa được; máy thu phải chờ đủ các khối đã xáo trộn mới ghép lại nên tăng độ trễ."
  },
  {
    id: "m15", topic: "1c",
    question: "Trong kỹ thuật phân tập thu kết hợp tỷ số cực đại (MRC), máy thu nhân tín hiệu thu với liên hợp phức h* của vector kênh nhằm mục đích gì?",
    options: [
      "Xóa bỏ hoàn toàn nhiễu nhiệt của mạch thu về 0.",
      "Đồng pha các nhánh tín hiệu để cộng hưởng tăng cường và đặt trọng số theo SNR để tránh khuếch đại nhiễu.",
      "Tách tín hiệu của 2 người dùng khác nhau trên cùng tần số.",
      "Giảm băng thông tín hiệu xuống một nửa."
    ],
    answer: 1,
    hint: "Nếu cộng thẳng hai nhánh tín hiệu lệch pha thì chuyện gì xảy ra?",
    explanation: "Nhân với h* vừa triệt tiêu độ lệch pha giữa các nhánh (để tín hiệu cộng hưởng với hệ số |h₁|² + |h₂|²) vừa ưu tiên trọng số lớn hơn cho nhánh có SNR cao."
  },
  {
    id: "m16", topic: "1c",
    question: "Vì sao kỹ thuật trải phổ chuỗi trực tiếp (DSSS) chống nhiễu băng thông hẹp rất hiệu quả?",
    options: [
      "Vì máy phát nhảy liên tục sang tần số khác mỗi khi thấy nhiễu.",
      "Vì tại máy thu, phép giải trải phổ làm tín hiệu gốc co hẹp lại trong khi trải loãng nhiễu băng hẹp ra khắp băng rộng rồi bộ lọc cắt bỏ phần lớn nhiễu.",
      "Vì DSSS tự động tăng công suất phát lên 100 lần khi có nhiễu.",
      "Vì DSSS chỉ dùng ăng-ten parabol định hướng."
    ],
    answer: 1,
    hint: "Đếm số lần tín hiệu gốc và nhiễu băng hẹp được nhân với mã trải phổ!",
    explanation: "Tín hiệu gốc nhân mã 2 lần (phát + thu) nên tự hủy mã và co hẹp lại; nhiễu băng hẹp chỉ bị nhân mã 1 lần ở thu nên bị trải rộng loãng công suất, phần lớn nằm ngoài bộ lọc thông dải hẹp bị loại bỏ."
  },
  {
    id: "m17", topic: "1c",
    question: "Trong OFDM, điều kiện nào cho phép các sóng mang con xếp chồng phổ lên nhau mà KHÔNG cần khoảng bảo vệ (guard band)?",
    options: [
      "Mỗi sóng mang con phát ở một khe thời gian khác nhau.",
      "Tính trực giao: đỉnh phổ của sóng mang con này trùng đúng vào điểm 0 của tất cả các sóng mang con khác.",
      "Dùng mã trải phổ trực giao giống CDMA.",
      "Dùng công suất phát cực nhỏ ở mỗi sóng mang con."
    ],
    answer: 1,
    hint: "Chữ 'O' trong OFDM có nghĩa là gì?",
    explanation: "Tính trực giao (Orthogonal) làm đỉnh của mỗi subcarrier nằm đúng vị trí bằng 0 của mọi subcarrier khác, giúp xếp chồng phổ không nhiễu và tiết kiệm ~50% băng thông so với FDM thường."
  },
  {
    id: "m18", topic: "1c",
    question: "Tiền tố vòng (Cyclic Prefix — CP) trong OFDM được tạo ra bằng cách nào và giải quyết vấn đề gì?",
    options: [
      "Chèn khoảng lặng bằng 0 trước mỗi symbol để tiết kiệm pin.",
      "Sao chép phần đuôi của symbol đặt lên phía trước để hấp thụ tia phản xạ đến trễ (chống ISI) và tránh nhảy bậc gây nhiễu kênh kề.",
      "Sao chép phần đầu của gói TCP gắn vào cuối khung MAC.",
      "Gửi lại nguyên cả symbol 2 lần liên tiếp để dự phòng."
    ],
    answer: 1,
    hint: "Nếu chỉ chèn khoảng trống bằng 0 (khoảng lặng) thì tín hiệu có bị đứt gãy gây tràn phổ sang kênh kề không?",
    explanation: "CP chép đuôi symbol đặt ra trước vừa hấp thụ tia đa đường đến muộn (máy thu bỏ qua đoạn CP → sạch ISI), vừa giữ sóng liên tục mượt mà tránh nhiễu kênh kề (ACI)."
  },
  {
    id: "m19", topic: "1c",
    question: "Tại sao hệ thống MIMO N×N tăng dung lượng vượt trội hơn hẳn Phân tập (Diversity) N×N?",
    options: [
      "Vì MIMO dùng băng thông gấp N lần Diversity.",
      "Vì Diversity chỉ tăng SNR bên trong hàm log₂ (tăng chậm), còn MIMO phát N luồng song song nên tăng tuyến tính N·B·log₂(1+r).",
      "Vì MIMO không cần ước lượng ma trận kênh H.",
      "Vì MIMO chỉ hoạt động trong môi trường trống không có vật cản."
    ],
    answer: 1,
    hint: "So sánh công thức B·log₂(1 + rN²) và N·B·log₂(1 + r).",
    explanation: "MIMO tách thành N đường truyền song song trên cùng băng thông nên hệ số N đứng ngoài hàm log₂ (tăng tuyến tính), vượt xa việc tăng SNR bên trong hàm log₂ của Diversity."
  },
  {
    id: "m20", topic: "1c",
    question: "Môi trường nào giúp MIMO ghép kênh không gian (Spatial Multiplexing) đạt hiệu quả tách luồng CAO NHẤT?",
    options: [
      "Không gian trống hoàn toàn chỉ có 1 tia LOS thẳng, mọi hệ số h_ij giống hệt nhau.",
      "Môi trường giàu đa đường (non-LOS), các ăng-ten cách nhau ≥ λ/2 tạo ra các đường truyền ít tương quan.",
      "Đặt tất cả các ăng-ten dính sát nhau (< λ/20) để cùng pha.",
      "Kênh có SNR cực thấp ở rìa vùng phủ."
    ],
    answer: 1,
    hint: "Nhớ bài toán giải hệ phương trình tuyến tính y = Hx + n: điều kiện để ma trận H khả nghịch tốt là gì?",
    explanation: "Nếu mọi đường truyền giống nhau (h_ij = 1), các phương trình trùng nhau không giải tách được luồng. Đa đường phong phú + khoảng cách ăng-ten ≥ λ/2 giúp ma trận kênh H độc lập, tách luồng sạch sẽ."
  },
  {
    id: "m21", topic: "1c",
    question: "Đánh đổi chính giữa MU-MIMO (MIMO đa người dùng) so với SU-MIMO (MIMO đơn người dùng) là gì?",
    options: [
      "MU-MIMO chỉ dùng được cho 1 thiết bị tại 1 thời điểm.",
      "MU-MIMO phục vụ đồng thời nhiều thiết bị ít ăng-ten, nhưng các máy thu không chia sẻ tín hiệu cho nhau nên khả năng triệt nhiễu chéo hạn chế hơn SU-MIMO.",
      "MU-MIMO không thể chạy cùng OFDM.",
      "SU-MIMO luôn tốn ít ăng-ten ở phía máy khách hơn MU-MIMO."
    ],
    answer: 1,
    hint: "Trong MU-MIMO, điện thoại A và điện thoại B nằm ở hai vị trí khác nhau — chúng có gom tín hiệu lại để cùng nhân H⁻¹ được không?",
    explanation: "Trong MU-MIMO, mỗi máy thu chỉ thấy tín hiệu ở ăng-ten của riêng nó nên không tự hủy nhiễu chéo như SU-MIMO; gánh nặng dồn vào tiền mã hóa phía trạm gốc, nên là sự đánh đổi giữa phục vụ đồng thời và tốc độ triệt nhiễu tối đa."
  },

  // ===== 2a: Kiến trúc mạng di động & Mạng tổ ong (7 câu) =====
  {
    id: "m22", topic: "2a",
    question: "Trong quy hoạch mạng tổ ong, tại sao chọn mô hình hình lục giác đều thay vì hình vuông hay tam giác đều?",
    options: [
      "Vì ăng-ten thực tế luôn phát sóng theo đúng hình lục giác.",
      "Vì trong 3 đa giác đều lát kín mặt phẳng, lục giác gần hình tròn phủ sóng nhất (tràn sóng ít nhất: 17%) và 6 cell kề cách đều tâm.",
      "Vì hình lục giác cho phép tái sử dụng N = 2 và N = 5.",
      "Vì hình lục giác không bị ảnh hưởng bởi vật cản tòa nhà."
    ],
    answer: 1,
    hint: "So sánh tỷ lệ vùng tròn tràn ra ngoài ở tam giác (59%), vuông (36%) và lục giác (17%).",
    explanation: "Lục giác chỉ là mô hình quy hoạch: gần hình tròn nhất (ít tràn năng lượng thừa nhất) và mọi cell lân cận đều ở cùng 1 khoảng cách d = √3·R."
  },
  {
    id: "m23", topic: "2a",
    question: "Theo công thức kích thước cụm tái sử dụng tần số N = I² + J² + I·J, giá trị nào sau đây KHÔNG THỂ là kích thước cụm hợp lệ?",
    options: ["N = 3", "N = 4", "N = 6", "N = 7"],
    answer: 2,
    hint: "Thử thay các cặp số nguyên không âm (I, J) nhỏ: (1,0), (1,1), (2,0), (2,1).",
    explanation: "(1,1)→3, (2,0)→4, (2,1)→7 đều hợp lệ. Không có cặp số nguyên không âm nào cho N = 2, 5, 6."
  },
  {
    id: "m24", topic: "2a",
    question: "Khi thu nhỏ bán kính cell đi một nửa (F = 2) trên cùng một khu vực (giữ nguyên mẫu tái sử dụng N), điều nào sau đây ĐÚNG?",
    options: [
      "Số trạm gốc tăng gấp 2 lần, tần suất chuyển giao giảm một nửa.",
      "Số trạm gốc và tổng dung lượng tăng gấp 4 lần (F²), công suất phát giảm ~12 dB, nhưng tần suất chuyển giao và chi phí hạ tầng tăng mạnh.",
      "Tổng dung lượng không đổi vì số kênh K của nhà mạng không đổi.",
      "Công suất phát phải tăng thêm 12 dB để chống nhiễu."
    ],
    answer: 1,
    hint: "Diện tích hình tròn/lục giác tỷ lệ với R², còn suy hao thực tế tỷ lệ khoảng R⁴.",
    explanation: "Giảm bán kính đi F = 2 lần → diện tích giảm 4 lần → cần F² = 4 lần số trạm (dung lượng tăng 4 lần), công suất giảm F⁴ = 16 lần (~12 dB), nhưng xe di chuyển qua cell nhanh hơn nên tăng mạnh Handover và chi phí triển khai."
  },
  {
    id: "m25", topic: "2a",
    question: "Hai thay đổi kiến trúc mang tính bước ngoặt của 4G LTE so với 3G UMTS là gì?",
    options: [
      "Thêm lõi chuyển mạch kênh thứ hai và thêm RNC thứ hai.",
      "Bỏ lõi chuyển mạch kênh (chuyển sang All-IP, thoại qua VoLTE/IMS) và bỏ RNC để làm phẳng mạng truy nhập (chỉ còn eNodeB).",
      "Bỏ thẻ SIM và chuyển sang dùng CSMA/CA như WiFi.",
      "Gộp chức năng điều khiển và chở dữ liệu vào chung 1 nút duy nhất."
    ],
    answer: 1,
    hint: "Nhớ 3 điểm nghẽn của 3G: nuôi 2 lõi cồng kềnh, RNC gây trễ, và nút lõi ôm cả điều khiển lẫn dữ liệu.",
    explanation: "4G bỏ lõi kênh → All-IP (EPC), bỏ RNC → phẳng hóa RAN còn eNodeB (giảm trễ, lập lịch nhanh), và tách riêng Mặt phẳng Điều khiển (MME) khỏi Mặt phẳng Dữ liệu (SGW/PGW)."
  },
  {
    id: "m26", topic: "2a",
    question: "Trong 4G LTE, việc tách riêng MME (Điều khiển) khỏi SGW/PGW (Dữ liệu) mang lại lợi ích trực tiếp gì so với 3G?",
    options: [
      "Cho phép mạng 4G chạy chuyển giao mềm như 3G.",
      "Cho phép nhà mạng mở rộng độc lập dung lượng xử lý dữ liệu khi lưu lượng bùng nổ mà không cần nâng cấp phần điều khiển.",
      "Loại bỏ hoàn toàn nhu cầu dùng địa chỉ IP.",
      "Giúp điện thoại không cần kết nối với eNodeB."
    ],
    answer: 1,
    hint: "Ở 3G, SGSN phải làm cả báo hiệu lẫn chuyển tiếp gói tin.",
    explanation: "Lưu lượng dữ liệu người dùng tăng nhanh hơn báo hiệu rất nhiều; tách Control Plane và User Plane giúp mở rộng độc lập từng mặt phẳng, tiết kiệm chi phí và tăng hiệu năng."
  },
  {
    id: "m27", topic: "2a",
    question: "Cơ chế nào của kiến trúc lõi 5G cho phép tạo ra nhiều mạng lõi logic cô lập hoàn toàn (riêng cho eMBB, URLLC, mMTC) trên cùng một hạ tầng vật lý dùng chung?",
    options: ["Cell Sectoring", "Network Slicing (Cắt lát mạng)", "Carrier Aggregation", "Soft Handover"],
    answer: 1,
    hint: "5G cần phục vụ đồng thời 3 nhóm dịch vụ có yêu cầu đối lập nhau mà không ảnh hưởng chéo.",
    explanation: "Network Slicing chạy trên kiến trúc lõi hướng dịch vụ (SBA) cho phép tạo các lát cắt mạng ảo cô lập với SMF/UPF và cấu hình riêng trên cùng hạ tầng trạm gốc và trung tâm dữ liệu."
  },
  {
    id: "m28", topic: "2a",
    question: "Trong kiến trúc trạm gốc 5G phân tách thành RU – DU – CU, nguyên tắc phân chia các tầng xử lý là gì?",
    options: [
      "Đưa toàn bộ phần RF lên trung tâm dữ liệu cách xa hàng trăm km.",
      "Giữ các tầng cần phản hồi thời gian thực (RU, DU) sát ăng-ten, còn gom tầng điều khiển cận thời gian thực (CU) về trung tâm/cloud.",
      "Mỗi RU bắt buộc phải có 1 CU riêng đặt ngay trên cột ăng-ten.",
      "CU chỉ dùng cho thoại 2G, DU dùng cho 4G."
    ],
    answer: 1,
    hint: "Nhớ câu chốt của slide 22 (5G): 'Time-critical layers stay near the antenna; the CU can sit far away.'",
    explanation: "RU (RF) đặt tại ăng-ten, DU (PHY/MAC/RLC — real-time) đặt gần ăng-ten, còn CU (RRC/SDAP/PDCP — near real-time) gom về trung tâm (1 CU phục vụ nhiều DU) để tiết kiệm chi phí trạm và chia sẻ tài nguyên tính toán."
  },

  // ===== 2b: Dồn kênh, phân kênh, truy cập 2G–5G (8 câu) =====
  {
    id: "m29", topic: "2b",
    question: "Sự khác biệt căn bản về cơ chế truy cập môi trường truyền giữa mạng di động (2G–5G) và mạng WiFi (802.11 DCF) là gì?",
    options: [
      "Mạng di động dùng truy cập ngẫu nhiên CSMA/CA, còn WiFi dùng lập lịch tập trung.",
      "Mạng di động dùng truy cập theo lập lịch (trạm gốc cấp tài nguyên nên không đụng độ nội cell khi đang truyền), còn WiFi dùng truy cập ngẫu nhiên tranh chấp từng khung.",
      "Cả hai đều dùng CSMA/CD.",
      "Cả hai đều dùng FDMA cố định."
    ],
    answer: 1,
    hint: "Ở mạng di động, cuộc gọi đang diễn ra có phải lắng nghe kênh và chạy Random Backoff cho từng gói không?",
    explanation: "Mạng di động chạy trên phổ cấp phép và có trạm gốc lập lịch tập trung (khe thời gian, mã, Resource Block); WiFi trên phổ miễn phép dùng truy cập ngẫu nhiên CSMA/CA."
  },
  {
    id: "m30", topic: "2b",
    question: "Vì sao trong 2G GSM (dùng FDD hai băng riêng), khung đường lên vẫn được bố trí lệch pha trễ 3 khe thời gian so với khung đường xuống?",
    options: [
      "Để tăng gấp 3 lần tốc độ dữ liệu.",
      "Để máy cầm tay không bao giờ phải vừa phát vừa thu cùng một khoảnh khắc, giúp đơn giản hóa phần cứng.",
      "Để tránh hiệu ứng Doppler.",
      "Để dùng chung băng tần với WiFi."
    ],
    answer: 1,
    hint: "Nhớ slide 'The Handset Still Takes Turns': trạm gốc thu phát đồng thời nhưng điện thoại thì sao?",
    explanation: "Lệch pha 3 khe (1.73 ms) giúp máy cầm tay thu ở khe của mình, chuyển tần rồi mới phát ở khe đường lên sau đó 3 khe — tránh tự gây nhiễu và giảm độ phức tạp bộ lọc trên điện thoại."
  },
  {
    id: "m31", topic: "2b",
    question: "Trong mạng 3G UMTS (WCDMA), mục đích phân biệt của Spreading code (mã trải) và Scrambling code (mã trộn) là gì?",
    options: [
      "Cả hai đều chỉ dùng để mã hóa bảo mật chống nghe lén.",
      "Spreading code trải phổ, tách các người dùng/kênh trong cùng 1 cell & chỉnh tốc độ; Scrambling code phân biệt các cell (hoặc UE) khác nhau mà không mở rộng thêm băng thông.",
      "Scrambling code làm tăng băng thông gấp 256 lần, còn Spreading code thu hẹp băng thông.",
      "Spreading code chỉ dùng ở 2G GSM."
    ],
    answer: 1,
    hint: "Nhớ câu 1.2 của đề CK 2023–2024!",
    explanation: "Spreading code (trực giao OVSF) tách kênh trong cùng cell và chỉnh tốc độ qua hệ số SF; Scrambling code (giả ngẫu nhiên) phân biệt các trạm gốc/cell khác nhau giúp thực hiện N = 1 mà không nhầm mã giữa các cell."
  },
  {
    id: "m32", topic: "2b",
    question: "Tại sao vấn đề gần–xa (Near–Far Problem) đặc biệt nghiêm trọng trong hệ thống CDMA và cách khắc phục là gì?",
    options: [
      "Vì máy gần dùng hết khe thời gian của máy xa; khắc phục bằng RTS/CTS.",
      "Vì mọi máy phát chung tần số cùng lúc nên tín hiệu cực mạnh từ máy gần sẽ nhấn chìm tín hiệu yếu từ máy xa; khắc phục bằng điều khiển công suất chặt chẽ (Open-loop + Closed-loop).",
      "Vì sóng ở máy gần có tần số cao hơn máy xa; khắc phục bằng FDD.",
      "CDMA không bị vấn đề gần–xa."
    ],
    answer: 1,
    hint: "Nếu mọi tín hiệu đến trạm gốc có công suất chênh lệch quá lớn thì phần nhiễu rò rỉ từ máy gần sẽ làm gì máy xa?",
    explanation: "Do mã thực tế không trực giao tuyệt đối 100%, tín hiệu mạnh áp đảo từ máy gần tạo nhiễu nền che lấp hoàn toàn máy ở xa → bắt buộc điều khiển công suất để mọi tín hiệu tới trạm gốc bằng nhau."
  },
  {
    id: "m33", topic: "2b",
    question: "Lý do chính khiến 4G LTE dùng OFDMA cho đường xuống nhưng lại chuyển sang SC-FDMA cho đường lên là gì?",
    options: [
      "Vì SC-FDMA có băng thông rộng hơn OFDMA gấp 5 lần.",
      "Vì OFDMA có tỷ số công suất đỉnh/trung bình (PAPR) cao gây hao pin cho bộ khuếch đại điện thoại; SC-FDMA giảm PAPR giúp tiết kiệm pin.",
      "Vì SC-FDMA không cần dùng ăng-ten.",
      "Vì điện thoại không giải mã được tín hiệu OFDM."
    ],
    answer: 1,
    hint: "So sánh nguồn điện của trạm gốc (điện lưới) và điện thoại di động (pin nhỏ).",
    explanation: "OFDMA có PAPR cao (~7.7 dB) không hợp với bộ khuếch đại công suất nhỏ chạy pin của điện thoại; SC-FDMA thêm bước DFT giúp giảm PAPR (~5.4 dB) để tiết kiệm pin và giảm giá phần cứng."
  },
  {
    id: "m34", topic: "2b",
    question: "Trong lập lịch tài nguyên tại trạm gốc 4G (eNodeB), chiến lược nào cân bằng tốt nhất giữa tổng thông lượng cao và không 'bỏ đói' người dùng ở biên cell?",
    options: ["Round Robin", "Max Throughput", "Proportional Fair", "First-Come First-Served (FIFO)"],
    answer: 2,
    hint: "Round Robin bỏ qua chất lượng sóng (chậm); Max Throughput chỉ chọn máy gần trạm (bỏ đói biên cell).",
    explanation: "Proportional Fair chọn người dùng có tỷ lệ (tốc độ tức thời / tốc độ trung bình của chính họ) cao nhất → vừa tận dụng đỉnh sóng để đạt thông lượng tốt, vừa bảo đảm máy biên cell vẫn được cấp tài nguyên đều."
  },
  {
    id: "m35", topic: "2b",
    question: "Ưu điểm nổi bật của chế độ song công TDD so với FDD trong mạng 4G/5G là gì?",
    options: [
      "Không cần đồng bộ thời gian giữa các trạm gốc liền kề.",
      "Chỉ cần 1 băng tần đơn lẻ, phần cứng rẻ hơn và có thể tùy chỉnh linh hoạt tỷ lệ băng thông tải xuống / tải lên.",
      "Luôn có tầm phủ sóng rộng gấp đôi FDD ở cùng tần số.",
      "Không cần khoảng bảo vệ giữa chiều lên và chiều xuống."
    ],
    answer: 1,
    hint: "Lưu lượng Internet thực tế thường tải xuống nhiều hơn hay tải lên nhiều hơn?",
    explanation: "TDD dùng chung 1 băng chia luân phiên khung con lên/xuống nên điều chỉnh được tỷ lệ DL:UL (VD 2:3 đến 9:1) phù hợp thực tế, phần cứng không cần diplexer và đặc tính kênh 2 chiều giống nhau."
  },
  {
    id: "m36", topic: "2b",
    question: "Trong 5G NR, hai cơ chế nào giúp GIẢM ĐỘ TRỄ vô tuyến (URLLC) và TIẾT KIỆM PIN khi dùng kênh rất rộng (100–400 MHz)?",
    options: [
      "Chuyển về TDMA 8 khe và dùng mã Turbo.",
      "Khe thời gian ngắn linh hoạt + Mini-slot (giảm trễ); Bandwidth Parts (BWP) + trạng thái RRC_INACTIVE (tiết kiệm pin).",
      "Tắt bỏ OFDM và chuyển sang dùng sóng 900 MHz.",
      "Dùng Soft Handover kết nối cùng lúc 4 trạm gốc."
    ],
    answer: 1,
    hint: "Nhớ 5 trụ cột vô tuyến của 5G NR so với 4G.",
    explanation: "Tăng khoảng cách sóng mang con co ngắn khe xuống 0.125 ms + mini-slot giúp giảm mạnh độ trễ; BWP giúp điện thoại chỉ mở phần băng thông cần thiết và RRC_INACTIVE giữ ngữ cảnh khi ngủ nhẹ giúp tiết kiệm pin."
  },

  // ===== 2c: Hỗ trợ di động (5 câu) =====
  {
    id: "m37", topic: "2c",
    question: "Trong các chiến lược quyết định chuyển giao (Handover), yếu tố nào có vai trò TRỰC TIẾP triệt tiêu hiệu ứng Ping-pong?",
    options: [
      "Chỉ so sánh S_B > S_A.",
      "Chỉ đặt ngưỡng tuyệt đối S_A < Th.",
      "Thêm khoảng trễ biên Hysteresis (chỉ chuyển sang B khi S_B − S_A > H).",
      "Tắt đo cường độ tín hiệu trung bình trượt."
    ],
    answer: 2,
    hint: "Ngưỡng Threshold chỉ kiểm tra trạm cũ yếu hay chưa; thứ gì tạo khoảng chênh lệch đệm giữa 2 chiều A→B và B→A?",
    explanation: "Hysteresis tạo khoảng đệm H ở cả 2 chiều (từ A sang B cần hơn +H, quay lại A cần hơn −H) nên các dao động nhỏ quanh biên giới không thể đẩy máy nhảy qua lại liên tục."
  },
  {
    id: "m38", topic: "2c",
    question: "Vì sao mạng di động quản lý vị trí thuê bao ở chế độ rỗi (Idle) theo Vùng (LA / TA) thay vì theo từng cell?",
    options: [
      "Vì mạng lõi không có đủ bộ nhớ lưu danh sách cell.",
      "Để cân bằng giữa chi phí báo hiệu cập nhật vị trí (nếu theo dõi quá nhỏ) và chi phí phát tìm gọi Paging (nếu vùng quá lớn).",
      "Vì thuê bao rỗi không thể di chuyển qua biên cell.",
      "Vì mỗi nhà mạng chỉ có duy nhất 1 vùng vị trí cho cả nước."
    ],
    answer: 1,
    hint: "Xét 2 thái cực: đi qua mỗi cell đều báo về lõi vs không báo gì để lõi phải gọi tìm cả nước.",
    explanation: "Gom nhiều cell thành 1 LA/TA giúp máy rỗi di chuyển bên trong vùng không tốn pin/báo hiệu cập nhật, trong khi lúc có cuộc gọi đến chỉ cần Paging trong phạm vi vùng đó."
  },
  {
    id: "m39", topic: "2c",
    question: "Trong mạng 4G LTE, cơ chế nào giúp thuê bao giữ nguyên địa chỉ IP (không ngắt phiên TCP/video call) khi di chuyển đổi sang eNodeB mới?",
    options: [
      "eNodeB mới tự cấp lại địa chỉ IP giống hệt IP cũ bằng DHCP.",
      "PGW giữ cố định địa chỉ IP của UE, còn SGW làm điểm neo di động và chỉ chuyển đầu cuối đường hầm GTP từ eNodeB cũ sang eNodeB mới.",
      "Điện thoại chạy đồng thời Soft Handover với 2 eNodeB suốt cuộc gọi.",
      "Ứng dụng tự động đổi sang mạng 2G."
    ],
    answer: 1,
    hint: "Trong 4G, nút nào cấp IP và nút nào là Mobility Anchor?",
    explanation: "Đường hầm GTP bọc gói IP của UE từ eNodeB → SGW → PGW. Khi handover, chỉ đoạn cuối giữa SGW và eNodeB thay đổi (còn PGW giữ nguyên IP), nên Internet bên ngoài hoàn toàn không thấy gián đoạn."
  },
  {
    id: "m40", topic: "2c",
    question: "Một cell nhận trung bình 30 cuộc gọi mỗi giờ, thời lượng trung bình mỗi cuộc gọi là 2 phút. Cường độ lưu lượng A bằng bao nhiêu Erlang?",
    options: ["60 Erlangs", "15 Erlangs", "1 Erlang", "0.5 Erlang"],
    answer: 2,
    hint: "CẨN THẬN BẪY ĐỔI ĐƠN VỊ! Quy đổi λ và h về CÙNG đơn vị thời gian trước khi nhân A = λ·h.",
    explanation: "30 cuộc gọi/giờ = 0.5 cuộc gọi/phút. Nhân với h = 2 phút → A = 0.5 × 2 = 1 Erlang. (Hoặc đổi 2 phút = 1/30 giờ → 30 × 1/30 = 1 Erlang). Bẫy phổ biến là nhân thẳng 30 × 2 = 60!"
  },
  {
    id: "m41", topic: "2c",
    question: "Vì sao 4G LTE và 5G quay lại dùng Chuyển giao cứng (Hard Handover) thay vì Chuyển giao mềm (Soft Handover) của 3G?",
    options: [
      "Vì Hard Handover không bao giờ bị mất gói.",
      "Vì 4G/5G đã bỏ RNC (không còn nút trung gian gộp luồng) và OFDMA lập lịch động rất nhanh; đồng thời khắc phục mất gói bằng cách chuyển tiếp gói chưa ACK qua giao diện X2/Xn.",
      "Vì 4G/5G không cho phép các trạm gốc nói chuyện với nhau.",
      "Vì điện thoại 4G/5G chỉ có 1 ăng-ten."
    ],
    answer: 1,
    hint: "Ai là người kết hợp 2 luồng tín hiệu đường lên trong 3G UMTS?",
    explanation: "Ở 3G có RNC (nối nhau qua Iur) để gộp luồng; 4G/5G phẳng hóa bỏ RNC và dùng OFDMA nên giữ 2 trạm đồng thời rất tốn phổ & phức tạp. Chuyển tiếp gói qua X2/Xn giúp Hard Handover gần như không mất dữ liệu."
  },

  // ===== 3a: Kiến trúc WiFi (3 câu) =====
  {
    id: "m42", topic: "3a",
    question: "Điều gì xảy ra khi một người dùng đang gọi video qua WiFi và di chuyển (Roaming) giữa 2 AP thuộc CÙNG một ESS so với giữa 2 ESS khác nhau?",
    options: [
      "Cả hai trường hợp đều bắt buộc xin lại địa chỉ IP mới qua DHCP.",
      "Trong 1 ESS: chỉ lặp Scan–Select–Associate và giữ nguyên IP (cuộc gọi tiếp tục); giữa 2 ESS: lặp đủ cả 5 bước (đổi IP, xác thực lại) → dễ ngắt cuộc gọi.",
      "Trong 1 ESS sẽ bị ngắt cuộc gọi, còn giữa 2 ESS thì không.",
      "Chuẩn 802.11 gốc quy định AP tự ra lệnh chuyển giao giống hệt mạng di động."
    ],
    answer: 1,
    hint: "Nhớ 5 bước gia nhập WiFi: Scan → Select → Associate → DHCP → Authenticate.",
    explanation: "Trong cùng 1 ESS (cùng LAN/subnet), máy chỉ đổi liên kết tầng 2 sang AP mới mà giữ nguyên IP & phiên xác thực. Sang ESS khác là mạng khác nên phải chạy lại toàn bộ 5 bước."
  },
  {
    id: "m43", topic: "3a",
    question: "Trong chế độ hạ tầng (Infrastructure), tại sao một khung dữ liệu WiFi gửi từ máy trạm A qua AP tới máy H trên mạng có dây cần tới 3 địa chỉ MAC (Ethernet chỉ có 2)?",
    options: [
      "Vì WiFi có địa chỉ IPv6 dài hơn Ethernet.",
      "Vì cần đồng thời địa chỉ nút nhận/phát của chặng vô tuyến hiện tại (AP và A) VÀ địa chỉ đích cuối cùng (máy H) để AP biết chuyển tiếp vào mạng có dây.",
      "Vì địa chỉ thứ 3 dùng để lưu mật khẩu WPA2.",
      "Vì mỗi trạm WiFi có 3 card mạng."
    ],
    answer: 1,
    hint: "Khung WiFi đi qua cầu nối AP — ADDR 1, 2 cho chặng vô tuyến, ADDR 3 cho phần còn lại của đường đi.",
    explanation: "Với chiều lên (To DS=1, From DS=0): ADDR 1 = MAC của AP (RA), ADDR 2 = MAC của A (TA/SA), ADDR 3 = MAC đích cuối H (DA)."
  },
  {
    id: "m44", topic: "3a",
    question: "So sánh Quét thụ động (Passive Scanning) và Quét chủ động (Active Scanning) trong WiFi:",
    options: [
      "Quét chủ động chậm hơn nhưng không gửi bất kỳ khung nào.",
      "Quét thụ động nghe chờ khung Beacon nên chậm hơn (≥100 ms/kênh) nhưng không tạo lưu lượng; Quét chủ động gửi Probe Request nên nhanh hơn nhiều (10–20 ms/kênh) nhưng tốn thêm airtime.",
      "Quét thụ động chỉ dùng ở băng 5 GHz.",
      "Quét chủ động chỉ dùng trong chế độ Ad Hoc."
    ],
    answer: 1,
    hint: "Beacon chỉ phát mỗi 100 ms, còn Probe Request nhận Probe Response gần như ngay lập tức.",
    explanation: "Passive Scan phải đợi ít nhất 1 chu kỳ Beacon trên mỗi kênh; Active Scan chủ động hỏi bằng Probe Request nên rút thời gian quét xuống 10–20 ms/kênh nhưng phát sinh thêm gói tin trên kênh."
  },

  // ===== 3b: CSMA/CA & RTS/CTS (4 câu) =====
  {
    id: "m45", topic: "3b",
    question: "Tại sao WiFi (IEEE 802.11) KHÔNG thể sử dụng cơ chế phát hiện đụng độ CSMA/CD như Ethernet có dây?",
    options: [
      "Vì gói tin WiFi quá nhỏ nên không thể đụng độ.",
      "Vì suy hao trong không gian rất lớn khiến tín hiệu tự phát át tín hiệu thu về tới 60–100 dB, radio không thể vừa phát vừa nghe đụng độ.",
      "Vì WiFi chạy trên băng tần cấp phép nên không bao giờ đụng độ.",
      "Vì card mạng WiFi không có bộ đếm thời gian."
    ],
    answer: 1,
    hint: "So sánh chênh lệch công suất phát–thu trên dây đồng (~1 dB) với trong không khí (60–100 dB).",
    explanation: "Tín hiệu tự phát lấn át hoàn toàn tín hiệu thu yếu ớt từ trạm khác nên WiFi không thể phát hiện đụng độ khi đang phát (No CD) → buộc phải đầu tư tránh đụng độ (CA) và xác nhận bằng ACK."
  },
  {
    id: "m46", topic: "3b",
    question: "Trong CSMA/CA, tại sao khoảng chờ SIFS bắt buộc phải NHỎ HƠN DIFS?",
    options: [
      "Để tiết kiệm pin cho router.",
      "Để khung điều khiển phản hồi (ACK, CTS) luôn được phát ra trước khi bất kỳ trạm tranh chấp nào chờ hết DIFS, biến DATA + ACK thành một giao dịch nguyên tử.",
      "Để ưu tiên khung dữ liệu lớn phát trước khung ACK.",
      "Để giảm tốc độ truyền của các trạm ở gần AP."
    ],
    answer: 1,
    hint: "Chuyện gì xảy ra nếu sau khi nhận xong DATA, bên nhận phải chờ DIFS ngang hàng với mọi trạm khác mới được gửi ACK?",
    explanation: "Nhờ SIFS < DIFS, ACK không bao giờ phải tranh chấp với các trạm muốn phát khung mới → nếu bên gửi không nhận được ACK thì chắc chắn đã xảy ra lỗi/đụng độ."
  },
  {
    id: "m47", topic: "3b",
    question: "Trong cơ chế Random Backoff của CSMA/CA, khi một trạm đang đếm lùi bộ đếm backoff thì có trạm khác chiếm kênh trước, trạm đó sẽ xử lý bộ đếm như thế nào?",
    options: [
      "Hủy bỏ gói tin ngay lập tức.",
      "Đóng băng (freeze) giá trị hiện tại; sau khi kênh rỗi trở lại đủ DIFS thì tiếp tục đếm nốt phần còn lại.",
      "Đặt lại về 0 và phát đè lên trạm kia.",
      "Nhân đôi CW ngay lập tức dù chưa hề phát."
    ],
    answer: 1,
    hint: "Kỹ thuật này đảm bảo công bằng cho những trạm đã chờ lâu.",
    explanation: "Đóng băng bộ đếm (Freezing the timer) giữ lại công sức chờ của trạm, tránh việc trạm bị phạt phải bốc lại số mới sau mỗi lần nhường kênh."
  },
  {
    id: "m48", topic: "3b",
    question: "Khi A truyền cho B có bật cơ chế RTS/CTS, làm thế nào nút ẩn C (ngoài tầm A nhưng trong tầm B) biết phải giữ im lặng?",
    options: [
      "C nghe được khung RTS của A gửi ra.",
      "C nghe được khung CTS do B phản hồi, đọc trường Duration trong CTS để nạp vào bộ đếm ngược NAV và không phát cho đến khi NAV về 0.",
      "B gửi tin nhắn SMS cho C.",
      "C tự động giảm công suất phát xuống một nửa."
    ],
    answer: 1,
    hint: "Nút ẩn C không nghe được A, vậy nút nào trong tầm C có thể 'nói hộ' cho A?",
    explanation: "C không nghe được RTS/DATA của A, nhưng nghe được CTS từ B. Trường Duration trong CTS báo tổng thời gian còn lại (SIFS + DATA + SIFS + ACK), giúp C đặt NAV và tránh phát đè tại B."
  },

  // ===== 3c: Tiết kiệm năng lượng WiFi (2 câu) =====
  {
    id: "m49", topic: "3c",
    question: "Trong Power Save Mode (PSM) của WiFi, bản đồ TIM nằm trong khung Beacon dùng để làm gì?",
    options: [
      "Mã hóa dữ liệu người dùng bằng khóa AES.",
      "Thông báo danh sách các trạm đang ngủ hiện có dữ liệu unicast được AP đệm sẵn để trạm đó gửi PS-Poll lấy về.",
      "Cấp địa chỉ IP tự động thay cho DHCP.",
      "Đo khoảng cách từ điện thoại đến AP."
    ],
    answer: 1,
    hint: "Vì AP vốn đã phát Beacon định kỳ, việc gắn TIM vào Beacon giúp giải quyết bài toán 'AP không tự đánh thức được máy ngủ'.",
    explanation: "TIM (Traffic Indication Map) liệt kê các trạm đang ngủ có gói unicast chờ ở AP. Trạm thức dậy nghe Beacon, thấy tên mình trong TIM thì gửi PS-Poll yêu cầu AP đẩy gói xuống."
  },
  {
    id: "m50", topic: "3c",
    question: "Trong chế độ tiết kiệm năng lượng của WiFi, vì sao ngoài TIM còn phải có DTIM?",
    options: [
      "Vì TIM chỉ dùng ở băng 2.4 GHz, còn DTIM dùng ở 5 GHz.",
      "Vì TIM chỉ điểm danh từng trạm riêng lẻ (unicast), còn DTIM buộc tất cả các trạm đang ngủ cùng thức dậy định kỳ để nhận các khung quảng bá/đa hướng (broadcast/multicast).",
      "Vì DTIM giúp tăng gấp đôi tốc độ truyền dữ liệu.",
      "Vì DTIM thay thế hoàn toàn khung ACK."
    ],
    answer: 1,
    hint: "Một gói Broadcast không gửi cho riêng 1 máy nào — nếu để từng máy tự gửi PS-Poll xin lại thì sẽ mất tính quảng bá!",
    explanation: "DTIM (Delivery Traffic Indication Map) xuất hiện sau mỗi vài chu kỳ Beacon để mọi trạm ngủ cùng thức dậy nhận trực tiếp gói broadcast/multicast mà AP phát ngay sau đó."
  }
];
