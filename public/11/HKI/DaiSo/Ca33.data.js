window.LESSON_DATA = {
  "number": 33,
  "title": "Ôn tập chương Giới hạn",
  "intro": "Phân loại bài tập theo chuyên đề, tra cứu phương pháp và theo dõi tiến độ từng ý.",
  "storageKey": "toan11-1-ds-ca33-v1",
  "progressFile": "11-HKI-DaiSo-Ca33.json",
  "topics": [
    "Giới hạn dãy số",
    "Giới hạn hàm số",
    "Hàm số liên tục"
  ],
  "types": [
    {
      "topic": 0,
      "title": "Giới hạn cơ bản và các phép toán",
      "hint": "Tính từng giới hạn trước khi ghép kết quả.",
      "formula": "\\lim (ku_n+lv_n)=kA+lB"
    },
    {
      "topic": 0,
      "title": "Lũy thừa chứa tham số",
      "hint": "Đưa các lũy thừa về số mũ n, rồi chia cho 9ⁿ.",
      "formula": "9^{n+a}=9^n 9^a"
    },
    {
      "topic": 0,
      "title": "Hiệu hai căn thức",
      "hint": "Nhân liên hợp rồi chia cho n.",
      "formula": "(\\sqrt A-\\sqrt B)(\\sqrt A+\\sqrt B)=A-B"
    },
    {
      "topic": 0,
      "title": "Tổng cấp số nhân lùi vô hạn",
      "hint": "Tìm số hạng đầu và tỉ lệ giữa hai lần liên tiếp.",
      "formula": "S=\\frac{u_1}{1-q},\\quad |q|<1"
    },
    {
      "topic": 0,
      "title": "Giới hạn diện tích hình học",
      "hint": "Tính diện tích ở bước n bằng số hình nhân diện tích mỗi hình.",
      "formula": "\\lim q^n=0\\quad (|q|<1)"
    },
    {
      "topic": 1,
      "title": "Giới hạn tại một điểm chứa căn",
      "hint": "Thay trực tiếp trước. Nếu gặp 0/0, tìm nhân tử chung.",
      "formula": "a^3+b^3=(a+b)(a^2-ab+b^2)"
    },
    {
      "topic": 1,
      "title": "Giới hạn tại vô cực",
      "hint": "So sánh bậc và kiểm tra dấu khi đưa biến ra ngoài căn.",
      "formula": "\\sqrt{x^2}=|x|"
    },
    {
      "topic": 1,
      "title": "Giới hạn lượng giác",
      "hint": "Kiểm tra mẫu trước khi thay giá trị của biến.",
      "formula": "\\cos 2x=1-2\\sin^2x"
    },
    {
      "topic": 1,
      "title": "Giới hạn một bên và giới hạn vô cực",
      "hint": "Xét dấu từng nhân tử gần điểm đang xét.",
      "formula": "x\\to 2^+\\Rightarrow x-2\\to 0^+"
    },
    {
      "topic": 1,
      "title": "Ứng dụng giới hạn hàm số",
      "hint": "Xác định đại lượng thay đổi, lập biểu thức và kiểm tra đơn vị.",
      "formula": "v(t_0)=\\lim_{t\\to t_0}\\frac{s(t)-s(t_0)}{t-t_0}"
    },
    {
      "topic": 2,
      "title": "Xét tính liên tục và tìm tham số",
      "hint": "Tìm tập xác định trước khi kiểm tra điểm ghép.",
      "formula": "\\lim_{x\\to c^-}f(x)=\\lim_{x\\to c^+}f(x)=f(c)"
    },
    {
      "topic": 2,
      "title": "Ứng dụng tính liên tục",
      "hint": "So sánh hai công thức tại thời điểm chuyển giai đoạn.",
      "formula": "T(t_0^-)=T(t_0)=T(t_0^+)"
    }
  ],
  "exercises": [
    {
      "id": "A1",
      "type": "1",
      "levels": "CCCC",
      "title": "Hai giới hạn a, b và cấp số cộng",
      "formula": "u_3=u_1+2d",
      "hint": "Chia phân thức đầu cho n, phân thức sau cho 25ⁿ.",
      "answer": "ĐĐSS",
      "explanation": "a = −∞, b = 0. Đường thẳng cắt trục hoành tại x = 0. Dãy 2026ⁿ tiến tới +∞ và u₃ = 1."
    },
    {
      "id": "A2",
      "type": "3",
      "levels": "TTTT",
      "title": "Hiệu hai căn chứa tham số a",
      "formula": "L=\\frac{a^2-a-2}{2}",
      "hint": "Hệ số của n còn lại bao nhiêu sau khi nhân liên hợp?",
      "answer": "ĐSĐĐ",
      "explanation": "Thay lần lượt 0, −2, 2 được −1, 2, 0. L = 0 khi a = −1 hoặc 2."
    },
    {
      "id": "A3",
      "type": "6",
      "levels": "CTTN",
      "title": "Căn bậc hai và căn bậc ba",
      "formula": "x+1=(\\sqrt[3]x+1)(\\sqrt[3]{x^2}-\\sqrt[3]x+1)",
      "hint": "Ý a có mẫu khác 0. Ở b, c, hãy liên hợp cả tử và mẫu.",
      "answer": "ĐSSĐ",
      "explanation": "Bốn giới hạn lần lượt bằng 4, 2, 1/3 và 3/4."
    },
    {
      "id": "A4",
      "type": "7",
      "levels": "CCCT",
      "title": "So sánh số mũ m và n",
      "formula": "f(x)=\\frac{2x^m-3x+2}{3x^n+5}",
      "hint": "Chia cả tử và mẫu cho xⁿ.",
      "answer": "SĐĐS",
      "explanation": "Các giới hạn lần lượt bằng 2/3, 0, +∞ và 0. Ở ý d, n − m và n − 1 đều dương."
    },
    {
      "id": "A5",
      "type": "8",
      "levels": "CCCN",
      "title": "Giới hạn sin, cos và tham số m",
      "formula": "2+m-m^2=0",
      "hint": "Ở ý d, mẫu tiến tới 0. Muốn thương có giới hạn hữu hạn, tử phải tiến tới đâu?",
      "answer": "SĐSĐ",
      "explanation": "Ba ý đầu được −1, 2, √3. Ở d, m = −1 cho −1, m = 2 cho −7/4. Chỉ m = 2 thỏa mãn."
    },
    {
      "id": "A6",
      "type": "11",
      "levels": "CTCT",
      "title": "Tính liên tục tại các điểm −2, 2, −3 và 1",
      "formula": "\\frac{\\sqrt{3x-2}+x}{2-x}=f(x)\\quad(x>1, x\\ne2)",
      "hint": "Kiểm tra mẫu tại 2. Ở điểm ghép 1, hãy so sánh hai phía.",
      "answer": "ĐĐĐĐ",
      "explanation": "Ý b theo cách gọi của đề. Tại 2 hàm không xác định, hai giới hạn trái và phải là +∞ và −∞. Tại 1 cần 1 + m = 2."
    },
    {
      "id": "A7",
      "type": "4",
      "levels": "T",
      "title": "Tổng chu vi hình vuông tô màu",
      "formula": "S=\\frac{2}{1-1/2}=4",
      "hint": "Cạnh giảm một nửa thì chu vi thay đổi thế nào?",
      "answer": "4",
      "explanation": "Ba chu vi đầu là 2, 1, 1/2. Công bội bằng 1/2."
    },
    {
      "id": "A8",
      "type": "4",
      "levels": "T",
      "title": "Tổng diện tích các hình tròn đã cắt",
      "formula": "S=\\frac{\\pi}{1-1/2}=2\\pi",
      "hint": "Đếm cả các hình bị che. Mỗi lần có bao nhiêu hình mới?",
      "answer": "6,28 cm²",
      "explanation": "Số hình tăng gấp đôi, diện tích mỗi hình còn 1/4 nên tổng diện tích mỗi lần còn 1/2."
    },
    {
      "id": "A9",
      "type": "4",
      "levels": "N",
      "title": "Tìm cạnh hình vuông ban đầu",
      "formula": "S_2=(a/4)^2+(3a/4)^2",
      "hint": "Hai cạnh góc vuông tại mỗi góc hình ban đầu dài bao nhiêu?",
      "answer": "2",
      "explanation": "Công bội là 5/8. Từ 8a²/3 = 32/3 và a dương suy ra a = 2."
    },
    {
      "id": "A10",
      "type": "10",
      "levels": "T",
      "title": "Nồng độ muối trong hồ",
      "formula": "C(t)=\\frac{4500}{300+3t}",
      "hint": "Khi thêm nước ngọt, đại lượng nào giữ nguyên?",
      "answer": "0 kg/m³",
      "explanation": "Giả sử nước trộn đều và không thất thoát. Khối lượng muối giữ nguyên 4500 kg, thể tích tăng không giới hạn."
    },
    {
      "id": "A11",
      "type": "10",
      "levels": "T",
      "title": "Chi phí trung bình mỗi mét khối",
      "formula": "\\overline C(x)=3/x+0{,}12",
      "hint": "Chia tổng chi phí cho sản lượng x dương.",
      "answer": "0,12 triệu đồng/m³",
      "explanation": "Chi phí cố định phân bổ cho một mét khối tiến tới 0."
    },
    {
      "id": "A12",
      "type": "12",
      "levels": "N",
      "title": "Hai thời điểm vật đạt 10 m/s",
      "formula": "t_1+t_2=2+\\sqrt6+6{,}5",
      "hint": "Tìm a tại giây thứ 5 rồi giải riêng trên từng khoảng.",
      "answer": "10,9 giây",
      "explanation": "5a − 3 = 7 nên a = 2. Loại nghiệm âm, giữ nguyên √6 đến khi làm tròn tổng."
    },
    {
      "id": "B1",
      "type": "1",
      "levels": "CCCC",
      "title": "Các phép toán với hai dãy số",
      "formula": "\\lim u_n=\\lim v_n=1/4",
      "hint": "Chia phân thức đầu cho n², đưa n ra ngoài căn ở phân thức sau.",
      "answer": "SĐSĐ",
      "explanation": "Bốn giới hạn lần lượt là 1/4, 0, −1/2 và 1/2."
    },
    {
      "id": "B2",
      "type": "2",
      "levels": "TTTN",
      "title": "Dãy lũy thừa và số giá trị nguyên của a",
      "formula": "\\lim u_n=9^{-a}",
      "hint": "Chia cho 9ⁿ. Lưu ý 9ᵃ nằm ở mẫu.",
      "answer": "ĐSSĐ",
      "explanation": "Ba giới hạn đầu bằng 1, 1/9, 9. Các số nguyên từ 2 đến 2024 có 2023 giá trị."
    },
    {
      "id": "B3",
      "type": "7",
      "levels": "CCTN",
      "title": "Phân thức và căn khi x tiến ra vô cực",
      "formula": "\\lim_{x\\to-\\infty}(\\sqrt{x^2+3x-1}+x)=-3/2",
      "hint": "Ở d, thêm x vào căn bậc hai và trừ x ở căn bậc ba.",
      "answer": "ĐĐSĐ",
      "explanation": "Ba giới hạn đầu là 1/2, 0, 3/2. Ở d, cộng −3/2 và −2/3 được −13/6."
    },
    {
      "id": "B4",
      "type": "9",
      "levels": "CTTN",
      "title": "Tìm m để giới hạn bên phải bằng +∞",
      "formula": "x^2-(m+2)x+2m=(x-2)(x-m)",
      "hint": "Xét riêng m = 2. Khi x tiến tới 2 từ bên phải, x − 2 mang dấu gì?",
      "answer": "ĐĐĐS",
      "explanation": "Tử tiến tới 3. Mẫu tiến tới 0 từ phía dương khi m ≤ 2. Chỉ có hai số nguyên dương 1 và 2."
    },
    {
      "id": "B5",
      "type": "11",
      "levels": "CCTN",
      "title": "Liên tục trên khoảng và trên tập xác định",
      "formula": "3+m=\\frac14\\Rightarrow m=-\\frac{11}{4}",
      "hint": "Kiểm tra các điểm 4, −1 và điểm ghép 1.",
      "answer": "ĐSSS",
      "explanation": "Hàm f không xác định tại 4. Thương f/g không xác định tại −1. Liên hợp ở bên phải 1 cho giới hạn 1/4."
    },
    {
      "id": "B6",
      "type": "4",
      "levels": "T",
      "title": "Hình vuông trong tam giác vuông cân",
      "formula": "S=\\frac{1/4}{1-1/4}=1/3",
      "hint": "Tìm cạnh hình vuông đầu từ tam giác vuông cân còn lại.",
      "answer": "0,33",
      "explanation": "Cạnh đầu bằng 1/2. Cạnh mỗi lần giảm một nửa, diện tích còn 1/4."
    },
    {
      "id": "B7",
      "type": "4",
      "levels": "T",
      "title": "Nối trung điểm các cạnh hình vuông",
      "formula": "16+8+4+\\cdots=32",
      "hint": "Đường chéo hình mới bằng cạnh hình trước.",
      "answer": "32 cm² hoặc 16 cm²",
      "explanation": "Tính cả hình ban đầu được 32 cm². Chỉ cộng các hình mới được 16 cm². Cần thống nhất cách hiểu khi chấm."
    },
    {
      "id": "B8",
      "type": "5",
      "levels": "C",
      "title": "Diện tích hình fractal ở bước n",
      "formula": "S_n=5^n(3^{-n})^2=(5/9)^n",
      "hint": "Đề hỏi diện tích ở bước n hay tổng qua mọi bước?",
      "answer": "0",
      "explanation": "Vì 0 < 5/9 < 1 nên diện tích tiến tới 0."
    },
    {
      "id": "B9",
      "type": "10",
      "levels": "N",
      "title": "Vận tốc khi hòn đá chạm đất",
      "formula": "v(t_0)=10t_0=10\\sqrt6",
      "hint": "Giải 5t₀² = 30, rồi dùng hiệu hai bình phương trong thương sai phân.",
      "answer": "24,5 m/s",
      "explanation": "Lấy t₀ = √6. Thương sai phân bằng 5(t + t₀). Xét thời điểm ngay trước khi chạm đất."
    },
    {
      "id": "B10",
      "type": "12",
      "levels": "T",
      "title": "Nhiệt độ tại thời điểm chuyển giai đoạn",
      "formula": "20+5\\cdot60=a-2\\cdot60",
      "hint": "Hai công thức cần cho cùng nhiệt độ tại phút 60.",
      "answer": "440",
      "explanation": "Tại phút 60 nhiệt độ là 320 °C. Đề in 20 ≤ t ≤ 60, chưa bao quát 20 phút đầu theo lời văn. Điều này không ảnh hưởng đến a."
    }
  ],
  "teachingNotes": [
    [
      "Bài mẫu và bài tự luyện",
      "<p>A6 → B5. Yêu cầu học sinh tìm tập xác định trước khi xét điểm ghép.</p><p>A7 → B6. Khi cạnh giảm một nửa, chu vi và diện tích thay đổi thế nào?</p><p>A12 → B10. Hai công thức phải cho cùng giá trị tại thời điểm nào?</p>"
    ],
    [
      "Lưu ý khi chấm",
      "A6b cần lưu ý quy ước về điểm gián đoạn. B7 cần xác định có tính hình ban đầu. B10 có khoảng thời gian chưa khớp lời văn. Xem chi tiết trong đáp án từng câu."
    ]
  ]
};
