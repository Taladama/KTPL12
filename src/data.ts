export type QuestionType = 'multiple-choice' | 'true-false';

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  text: string;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple-choice';
  options: string[];
  correctOptionIndex: number;
}

export interface TrueFalseStatement {
  id: string;
  text: string;
  isTrue: boolean;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true-false';
  statements: TrueFalseStatement[];
}

export type Question = MultipleChoiceQuestion | TrueFalseQuestion;

export const rawQuestions: Question[] = [
  // PHẦN 1
  {
    id: 'p1-1',
    type: 'multiple-choice',
    text: 'Theo quy định của pháp luật, khi tiến hành kinh doanh, mọi doanh nghiệp đều phải thực hiện nghĩa vụ',
    options: [
      'che giấu hành vi bạo lực.',
      'thống nhất địa điểm cư trú.',
      'định đoạt khối tài sản chung.',
      'đăng ký kinh doanh theo quy định.'
    ],
    correctOptionIndex: 3
  },
  {
    id: 'p1-2',
    type: 'multiple-choice',
    text: 'Chủ thể nào dưới đây có quyền tự mình nắm giữ, chi phối trực tiếp tài sản của mình thông qua việc chiếm giữ hợp pháp tài sản đó?',
    options: [
      'Người sử dụng lao động.',
      'Quyền có quyền định đoạt.',
      'Người có quyền sử dụng.',
      'Người chủ sở hữu tài sản.'
    ],
    correctOptionIndex: 3
  },
  {
    id: 'p1-3',
    type: 'multiple-choice',
    text: 'Theo quy định của pháp luật, hành vi nào sau đây của công dân bị cấm trong hôn nhân và gia đình?',
    options: [
      'Kiểm tra nhân thân.',
      'Phân biệt vị trí xã hội.',
      'Định đoạt tài sản riêng.',
      'Cưỡng ép kết hôn.'
    ],
    correctOptionIndex: 3
  },
  {
    id: 'p1-4',
    type: 'multiple-choice',
    text: 'Theo quy định của pháp luật, một trong những nội dung của quyền học tập là mọi công dân đều được',
    options: [
      'học không hạn chế.',
      'hưởng mọi ưu đãi.',
      'miễn, giảm học phí.',
      'cộng điểm khu vực.'
    ],
    correctOptionIndex: 0
  },
  {
    id: 'p1-5',
    type: 'multiple-choice',
    text: 'Theo quy định của pháp luật, trong bảo đảm an sinh xã hội, mọi công dân đều được tạo điều kiện để',
    options: [
      'hỗ trợ một dịch vụ xã hội.',
      'hưởng mọi dịch vụ xã hội.',
      'đáp ứng các dịch vụ xã hội.',
      'tiếp cận các dịch vụ xã hội.'
    ],
    correctOptionIndex: 3
  },
  {
    id: 'p1-6',
    type: 'multiple-choice',
    text: 'Phát biểu nào dưới đây là đúng về quyền và nghĩa vụ của công dân trong bảo vệ di sản văn hóa?',
    options: [
      'Công dân có quyền ngăn chặn các hành vi phá hoại di sản văn hoá nhưng không có nghĩa vụ xử lí những hành vi đó.',
      'Công dân có quyền tham quan các di sản văn hoá của dân tộc nhưng không có quyền tiếp cận những di sản văn hoá đó.',
      'Quyền hưởng thụ các di sản văn hoá của công dân được thể hiện ở các hoạt động tham quan di sản, biểu diễn nghệ thuật truyền thống.',
      'Bảo vệ di sản văn hoá là nghĩa vụ của Nhà nước, công dân không có nghĩa vụ quan tâm đến các vấn đề này.'
    ],
    correctOptionIndex: 2
  },
  {
    id: 'p1-7',
    type: 'multiple-choice',
    text: 'Một trong những nguyên tắc cơ bản của pháp luật quốc tế là nguyên tắc',
    options: [
      'không can thiệp công việc nội bộ của nước khác.',
      'tự do can thiệp công việc nội bộ của các nước.',
      'xâm phạm công việc nội bộ các nước lẫn nhau.',
      'nước lớn được quyền can thiệp vào nước nhỏ.'
    ],
    correctOptionIndex: 0
  },
  {
    id: 'p1-8',
    type: 'multiple-choice',
    text: 'Tất cả các quốc gia sẽ giải quyết các tranh chấp quốc tế với những quốc gia khác bằng các biện pháp hoà bình mà không làm phương hại đến hoà bình, an ninh và công lí quốc tế là thể hiện nguyên tắc cơ bản nào dưới đây của pháp luật quốc tế?',
    options: [
      'Quyền bình đẳng và tự quyết của các dân tộc.',
      'Bình đẳng về chủ quyền của các quốc gia.',
      'Không can thiệp công việc nội bộ của quốc gia khác.',
      'Giải quyết tranh chấp bằng biện pháp hòa bình.'
    ],
    correctOptionIndex: 3
  },
  {
    id: 'p1-9',
    type: 'multiple-choice',
    text: 'Người nước ngoài được hưởng các ưu đãi mà ngay cả công dân nước sở tại cũng không được hưởng (được quy định tại các Công ước quốc tế về quan hệ ngoại giao và lãnh sự) thuộc chế độ ưu đãi nào dưới đây?',
    options: [
      'Chế độ đãi ngộ tối huệ quốc.',
      'Chế độ với người đa quốc tịch.',
      'Chế độ đãi ngộ đặc biệt.',
      'Chế độ đãi ngộ quốc gia.'
    ],
    correctOptionIndex: 2
  },
  {
    id: 'p1-10',
    type: 'multiple-choice',
    text: 'Vùng biển nào dưới đây mà các quốc gia ven biển có chủ quyền hoàn toàn, tuyệt đối và đầy đủ giống như trên đất liền?',
    options: [
      'Vùng thềm lục địa.',
      'Vùng nội thủy.',
      'Vùng lãnh hải.',
      'Vùng tiếp lãnh hải.'
    ],
    correctOptionIndex: 1
  },
  {
    id: 'p1-11',
    type: 'multiple-choice',
    text: 'Trong hoạt động hợp tác kinh tế của Tổ chức Thương mại Thế giới, nguyên tắc nào dưới đây gắn liền với chế độ đối xử tối huệ quốc?',
    options: [
      'Cạnh tranh minh bạch.',
      'Không phân biệt đối xử.',
      'Tự do hoá thương mại.',
      'Cạnh tranh công bằng.'
    ],
    correctOptionIndex: 1
  },
  {
    id: 'p1-12',
    type: 'multiple-choice',
    text: 'Trong giao kết hợp đồng thương mại quốc tế, các bên tham gia không thực hiện các cam kết tuân thủ pháp luật, có hành vi trái đạo đức xã hội, gây thiệt hại cho bên thứ ba, cho lợi ích công cộng... là vi phạm nguyên tắc',
    options: [
      'thiện chí.',
      'tự do hợp đồng.',
      'trung thực.',
      'tuân thủ.'
    ],
    correctOptionIndex: 1 // wait, 12b is tự do hợp đồng. Let's check 12b -> index 1.
  },
  {
    id: 'p1-13',
    type: 'multiple-choice',
    text: 'Khi tiến hành hoạt động kinh doanh, mọi công dân phải thực hiện nghĩa vụ nào sau đây?',
    options: [
      'Tham gia bảo hiểm nhân thọ.',
      'Bảo vệ quyền lợi người tiêu dùng.',
      'Ứng dụng trí tuệ nhân tạo.',
      'Tổ chức hội nghị khách hàng.'
    ],
    correctOptionIndex: 1
  },
  {
    id: 'p1-14',
    type: 'multiple-choice',
    text: 'Khi chủ sở hữu tài sản thực hiện việc bán, trao đổi, tặng cho, cho vay, thừa kế đối với tài sản của mình là đã thực hiện quyền nào dưới đây đối với tài sản?',
    options: [
      'Quyền chiếm đoạt.',
      'Quyền chiếm hữu.',
      'Quyền định đoạt.',
      'Quyền sử dụng.'
    ],
    correctOptionIndex: 2
  },
  {
    id: 'p1-15',
    type: 'multiple-choice',
    text: 'Theo quy định của pháp luật, khi mục đích của hôn nhân không đạt được, công dân có quyền yêu cầu cơ các cơ quan nhà nước có thẩm quyền',
    options: [
      'đề bạt bổ nhiệm.',
      'hỗ trợ kinh phí.',
      'giải quyết việc làm.',
      'giải quyết ly hôn.'
    ],
    correctOptionIndex: 3
  },
  {
    id: 'p1-16',
    type: 'multiple-choice',
    text: 'Một trong những nội dung cơ bản của quyền học tập là mọi công dân đều được',
    options: [
      'hưởng tất cả chế độ ưu đãi.',
      'thay đổi đồng bộ chương trình giáo dục.',
      'điều chỉnh phương thức đào tạo.',
      'lựa chọn loại hình trường lớp.'
    ],
    correctOptionIndex: 3
  },
  {
    id: 'p1-17',
    type: 'multiple-choice',
    text: 'Pháp luật quy định về quyền của công dân trong bảo vệ, chăm sóc sức khoẻ thể hiện ở việc công dân được',
    options: [
      'cung cấp hoàn toàn miễn phí tất cả các loại thuốc.',
      'vui chơi, nghỉ ngơi, giải trí, rèn luyện thân thể.',
      'tự do di chuyển giữa các cơ sở y tế công lập nếu thích.',
      'hưởng thụ miễn phí các dịch vụ khám chữa bệnh.'
    ],
    correctOptionIndex: 1
  },
  {
    id: 'p1-18',
    type: 'multiple-choice',
    text: 'Phát biểu nào dưới đây là đúng về quyền và nghĩa vụ của công dân trong bảo vệ di sản văn hóa?',
    options: [
      'Quyền hưởng thụ các di sản văn hoá của công dân được thể hiện ở các hoạt động tham quan di sản, biểu diễn nghệ thuật truyền thống.',
      'Bảo vệ di sản văn hoá là nghĩa vụ của Nhà nước, công dân không có nghĩa vụ quan tâm đến các vấn đề này.',
      'Công dân có quyền tham quan các di sản văn hoá của dân tộc nhưng không có quyền tiếp cận những di sản văn hoá đó.',
      'Công dân có quyền ngăn chặn các hành vi phá hoại di sản văn hoá nhưng không có nghĩa vụ xử lí những hành vi đó.'
    ],
    correctOptionIndex: 0
  },
  {
    id: 'p1-19',
    type: 'multiple-choice',
    text: 'Nội dung nào dưới đây không phải là nguyên tắc cơ bản của pháp luật quốc tế?',
    options: [
      'Tận tâm thực hiện các cam kết quốc tế.',
      'Giải quyết tranh chấp bằng sử dụng quyền lực.',
      'Bình đẳng về chủ quyền các quốc gia.',
      'Hợp tác thiện chí với các quốc gia khác.'
    ],
    correctOptionIndex: 1
  },
  {
    id: 'p1-20',
    type: 'multiple-choice',
    text: 'Khi tham gia các quan hệ quốc tế, các quốc gia không có sự phân biệt về chế độ kinh tế, chính trị và xã hội đều bình đẳng về chủ quyền, bình đẳng về quyền và nghĩa vụ là thể hiện nguyên tắc nào dưới đây của pháp luật quốc tế?',
    options: [
      'Nghĩa vụ hợp tác với các quốc gia khác.',
      'Quyền bình đẳng và tự quyết của dân tộc.',
      'Tận tâm, thiện chí thực hiện cam kết.',
      'Bình đẳng về chủ quyền của các quốc gia.'
    ],
    correctOptionIndex: 3
  },
  {
    id: 'p1-21',
    type: 'multiple-choice',
    text: 'Trong thực tiễn quan hệ quốc tế, chế độ đãi ngộ tối huệ quốc được áp dụng đối với bộ phận dân cư nào dưới đây?',
    options: [
      'Công dân người nước ngoài.',
      'Người mang hai quốc tịch.',
      'Công dân của nước sở tại.',
      'Người không có quốc tịch.'
    ],
    correctOptionIndex: 0
  },
  {
    id: 'p1-22',
    type: 'multiple-choice',
    text: 'Những vùng biển nào dưới đây thuộc chủ quyền của quốc gia ven biển?',
    options: [
      'Nội thuỷ và lãnh hải.',
      'Tất cả các vùng biển.',
      'Các vùng biển ngoài bờ biển.',
      'Các vùng biển tàu thuyền đi lại.'
    ],
    correctOptionIndex: 0
  },
  {
    id: 'p1-23',
    type: 'multiple-choice',
    text: 'Quy định các nước thành viên WTO phải cam kết xoá bỏ các rào cản trong thương mại quốc tế là nội dung của nguyên tắc nào dưới đây?',
    options: [
      'Nguyên tắc minh bạch.',
      'Nguyên tắc không phân biệt đối xử.',
      'Nguyên tắc ưu đãi cho các nước đang phát triển.',
      'Nguyên tắc mở cửa thị trường.'
    ],
    correctOptionIndex: 3
  },
  {
    id: 'p1-24',
    type: 'multiple-choice',
    text: 'Theo nguyên tắc thiện chí và trung thực, các bên khi tham gia vào quan hệ hợp đồng thương mại ở tất cả các giai đoạn đều phải hoạt động với tinh thần thiện chí, trung thực và',
    options: [
      'được quyền tự do lựa chọn đối tác.',
      'không bên nào được thay đổi.',
      'không bên nào được lừa dối.',
      'được thay đổi nội dung hợp đồng.'
    ],
    correctOptionIndex: 2
  },

  // PHẦN 2
  {
    id: 'p2-1',
    type: 'true-false',
    text: 'Ông B có hai người con, trong đó có một cô con gái tên là chị T và một con trai tên là anh C. Mặc dù gia đình ông không gặp khó khăn về kinh tế, nhưng ông B tin rằng con gái không cần phải học nhiều, mà chỉ cần tìm một người chồng có điều kiện. Do đó, sau khi chị T hoàn thành lớp 9, ông đã không cho chị tiếp tục học trung học phổ thông mà yêu cầu chị ở nhà phụ giúp công việc gia đình. Ngược lại, anh C sau khi tốt nghiệp trung học phổ thông rất mong muốn theo học ngành Mỹ thuật tại một trường cao đẳng, vì anh có năng khiếu và đam mê với lĩnh vực này. Nhận thấy được nguyện vọng của con trai, ông B đã động viên và tạo điều kiện cho anh C ôn luyện, tham gia kỳ thi tuyển. Kết quả, anh C đã trúng tuyển vào trường đại học mà mình mong muốn.',
    statements: [
      { id: 'p2-1-a', text: 'a) Ông B chỉ vi phạm quyền bình đẳng giới trong giáo dục, không vi phạm quyền của công dân trong học tập.', isTrue: false },
      { id: 'p2-1-b', text: 'b) Việc học tiếp từ phổ thông lên đại học là anh C đã lựa chọn hình thức học tập không hạn chế.', isTrue: true },
      { id: 'p2-1-c', text: 'c) Ông B vi phạm quyền và nghĩa vụ của công dân trong gia đình.', isTrue: true },
      { id: 'p2-1-d', text: 'd) Ông B có thể bị xử phạt hành chính về hành vi vi phạm quyền học tập của công dân.', isTrue: true }
    ]
  },
  {
    id: 'p2-2',
    type: 'true-false',
    text: 'Sau khi cùng nhận bằng cử nhân, anh D và chị H trở về quê hương để lập nghiệp. Được nhận vào làm việc tại Ban văn hóa – xã hội của xã, anh D đã tích cực thực hiện đề án bảo tồn và phát triển một số lễ hội truyền thống kết hợp với phát triển kinh tế du lịch. Chị H được chính quyền địa phương hỗ trợ để thực hiện dự án bảo tồn trang phục đặc trưng của dân tộc mình gắn với hoạt động quảng bá thương mại trên các sàn thương mại điện tử. Những dự án của anh D và chị H đã góp phần giải quyết nhiều việc làm cho thanh niên trong xã, thu hút đông đảo khách du lịch tới tham quan và trải nghiệm. Từ kết quả của việc thực hiện đề án của anh D và chị H, Hội đồng nhân dân xã đã thông qua nghị quyết về việc hỗ trợ kinh phí để triển khai nhân rộng trong thời gian tới.',
    statements: [
      { id: 'p2-2-a', text: 'a) Chị H được thực hiện quyền của công dân trong bảo vệ di sản văn hóa nhưng chưa được thực hiện quyền tự do kinh doanh.', isTrue: false },
      { id: 'p2-2-b', text: 'b) Hoạt động bảo tồn và phát triển lễ hội truyền thống do anh D thực hiện là phù hợp với nghĩa vụ của công dân trong bảo vệ di sản văn hóa.', isTrue: false },
      { id: 'p2-2-c', text: 'c) Việc chị H thực hiện dự án bảo tồn trang phục đặc trưng của dân tộc mình gắn với hoạt động quảng bá thương mại trên các sàn thương mại điện tử là đã góp phần giữ gìn và phát huy giá trị của di sản văn hóa.', isTrue: true },
      { id: 'p2-2-d', text: 'd) Việc làm của anh D và chị H vừa thể hiện quyền vừa thể hiện trách nhiệm của công dân trong bảo vệ di sản văn hóa.', isTrue: true }
    ]
  }
];
