
const lessons = [
  {
    title: "Introduction to Block Coding",
    thai: "รู้จักการเขียนโปรแกรมแบบบล็อก",
    icon: "🧩",
    category: "พื้นฐาน",
    concept: "Block Coding คือการเขียนโปรแกรมด้วยการลากบล็อกคำสั่งมาต่อกัน แต่ละบล็อกแทนคำสั่งหนึ่งอย่าง โปรแกรมจะทำงานตามลำดับของบล็อกที่เชื่อมต่อกัน เหมาะสำหรับผู้เริ่มต้นเพราะมองเห็นโครงสร้างและลดปัญหาการพิมพ์ไวยากรณ์ผิด",
    blocks: [
      ["events", "hat", "เมื่อคลิกธงเขียว", "เริ่มทำงานเมื่อผู้ใช้กดธงเขียว"],
      ["looks", "stack", "พูด Hello! เป็นเวลา 2 วินาที", "แสดงข้อความในกรอบคำพูด"],
      ["motion", "stack", "เคลื่อนที่ 10 ก้าว", "ทำให้ตัวละครเคลื่อนที่ตามทิศที่หันอยู่"]
    ],
    script: "เมื่อคลิกธงเขียว\nพูด [Hello! ] เป็นเวลา (2) วินาที\nเคลื่อนที่ (10) ก้าว",
    result: "เมื่อกดธงเขียว ตัวละครจะแสดงคำว่า Hello! เป็นเวลา 2 วินาที จากนั้นเคลื่อนที่ไปข้างหน้า 10 ก้าว",
    reflection: "การต่อบล็อกจากบนลงล่างทำให้เข้าใจลำดับการทำงานของโปรแกรมได้ง่าย ก่อนเพิ่มคำสั่งที่ซับซ้อนควรทดลองทีละบล็อก",
    question: "โปรแกรม Scratch โดยทั่วไปเริ่มทำงานจากเหตุการณ์ใด",
    choices: ["เมื่อคลิกธงเขียว", "เมื่อปิดโปรแกรม", "เมื่อเปลี่ยนฉาก"],
    answer: 0
  },
  {
    title: "Motion & Movement",
    thai: "การเคลื่อนที่",
    icon: "🧭",
    category: "Motion",
    concept: "กลุ่ม Motion ใช้ควบคุมตำแหน่งและทิศทางของ Sprite บนเวที Scratch ใช้พิกัด x สำหรับซ้าย–ขวา และ y สำหรับล่าง–บน การกำหนดตำแหน่งเริ่มต้นช่วยให้ตัวละครเริ่มต้นในจุดเดิมทุกครั้ง",
    blocks: [
      ["motion", "stack", "ไปที่ x: (-150) y: (0)", "กำหนดตำแหน่งเริ่มต้นทางซ้ายของเวที"],
      ["motion", "stack", "หันไปทาง (90) องศา", "กำหนดให้ตัวละครหันไปทางขวา"],
      ["motion", "stack", "เลื่อนไปยัง x: (150) y: (0) ใน (2) วินาที", "เคลื่อนที่อย่างต่อเนื่องไปยังตำแหน่งเป้าหมาย"],
      ["motion", "stack", "หมุนตามเข็มนาฬิกา (15) องศา", "เปลี่ยนทิศทางของตัวละคร"]
    ],
    script: "เมื่อคลิกธงเขียว\nไปที่ x: (-150) y: (0)\nหันไปทาง (90) องศา\nเลื่อนไปยัง x: (150) y: (0) ใน (2) วินาที\nหมุนตามเข็มนาฬิกา (15) องศา",
    result: "ตัวละครเริ่มจากด้านซ้ายของเวที แล้วเลื่อนไปทางขวาอย่างนุ่มนวล ก่อนหมุนเล็กน้อย",
    reflection: "การใช้พิกัดและการกำหนดตำแหน่งเริ่มต้นช่วยควบคุมการเคลื่อนที่ให้แม่นยำและทำซ้ำได้",
    question: "พิกัดใดใช้ระบุตำแหน่งซ้าย–ขวา",
    choices: ["x", "y", "ขนาด"],
    answer: 0
  },
  {
    title: "Looks & Appearance",
    thai: "รูปลักษณ์และการแสดงผล",
    icon: "🎭",
    category: "Looks",
    concept: "กลุ่ม Looks ใช้เปลี่ยนสิ่งที่ผู้เล่นมองเห็น เช่น ข้อความ ชุดตัวละคร ขนาด การแสดงหรือซ่อน Sprite และการเปลี่ยนฉาก ช่วยสร้างการสื่อสารและเล่าเรื่องภายในเกม",
    blocks: [
      ["looks", "stack", "แสดง", "ทำให้ Sprite ปรากฏบนเวที"],
      ["looks", "stack", "พูด [ยินดีต้อนรับ] เป็นเวลา (2) วินาที", "แสดงข้อความจากตัวละคร"],
      ["looks", "stack", "เปลี่ยนขนาดทีละ (20)", "เพิ่มหรือลดขนาดของ Sprite"],
      ["looks", "stack", "เปลี่ยนชุดเป็น [costume2]", "สลับภาพชุดของ Sprite"],
      ["looks", "stack", "ซ่อน", "ทำให้ Sprite หายจากเวที"]
    ],
    script: "เมื่อคลิกธงเขียว\nแสดง\nพูด [ยินดีต้อนรับสู่สวนเวทมนตร์] เป็นเวลา (2) วินาที\nเปลี่ยนขนาดทีละ (20)\nรอ (1) วินาที\nซ่อน",
    result: "ตัวละครปรากฏขึ้น ทักทายผู้เล่น ขยายขนาดเล็กน้อย แล้วซ่อนตัว",
    reflection: "คำสั่ง Looks ช่วยทำให้ตัวละครสื่อสารกับผู้เล่นได้ ควรตั้งค่าการแสดงผลเริ่มต้นทุกครั้งที่เริ่มเกม",
    question: "บล็อกใดทำให้ตัวละครหายไปจากเวที",
    choices: ["ซ่อน", "แสดง", "พูด"],
    answer: 0
  },
  {
    title: "Sound",
    thai: "การใช้งานเสียง",
    icon: "🔔",
    category: "Sound",
    concept: "กลุ่ม Sound ใช้เพิ่มเสียงประกอบและเสียงตอบสนองต่อการกระทำของผู้เล่น สามารถเลือกเสียงจากแท็บ Sounds ของ Sprite และกำหนดได้ว่าจะรอให้เสียงเล่นจบก่อนทำคำสั่งถัดไปหรือไม่",
    blocks: [
      ["sound", "stack", "เริ่มเสียง [pop]", "เริ่มเล่นเสียงและทำคำสั่งถัดไปได้ทันที"],
      ["sound", "stack", "เล่นเสียง [chime] จนจบ", "รอให้เสียงเล่นจบก่อนทำคำสั่งถัดไป"],
      ["sound", "stack", "หยุดเสียงทั้งหมด", "หยุดเสียงที่กำลังเล่นทั้งหมด"]
    ],
    script: "เมื่อคลิกที่ตัวละครนี้\nเริ่มเสียง [pop]\nพูด [เก็บคริสตัลสำเร็จ!] เป็นเวลา (2) วินาที\n\nเมื่อคลิกธงเขียว\nเล่นเสียง [chime] จนจบ",
    result: "เมื่อผู้เล่นคลิกตัวละคร จะมีเสียง Pop ดังขึ้นพร้อมข้อความตอบสนอง ส่วนเสียง Chime จะเล่นจนจบเมื่อเริ่มโปรแกรม",
    reflection: "เสียงช่วยเพิ่มความน่าสนใจและทำให้ผู้เล่นทราบว่าการกระทำของตนส่งผลต่อเกม ควรเลือกเสียงให้เหมาะสมและไม่ดังเกินไป",
    question: "บล็อกใดรอให้เสียงเล่นจนจบก่อนทำคำสั่งถัดไป",
    choices: ["เล่นเสียงจนจบ", "เริ่มเสียง", "หยุดเสียงทั้งหมด"],
    answer: 0
  },
  {
    title: "Events",
    thai: "เหตุการณ์และการเริ่มทำงาน",
    icon: "⚡",
    category: "Events",
    concept: "กลุ่ม Events กำหนดเหตุการณ์ที่ทำให้สคริปต์เริ่มทำงาน เช่น การคลิกธงเขียว การกดแป้นพิมพ์ การคลิก Sprite หรือการได้รับข้อความ Broadcast ช่วยให้ตัวละครหลายตัวทำงานประสานกัน",
    blocks: [
      ["events", "hat", "เมื่อคลิกธงเขียว", "เริ่มสคริปต์เมื่อเริ่มโปรเจกต์"],
      ["events", "hat", "เมื่อกดปุ่ม [space]", "เริ่มสคริปต์เมื่อกดแป้นที่กำหนด"],
      ["events", "hat", "เมื่อ Sprite นี้ถูกคลิก", "เริ่มสคริปต์เมื่อคลิกตัวละคร"],
      ["events", "stack", "กระจายข่าวสาร [เปิดประตู]", "ส่งข้อความไปยัง Sprite อื่น"],
      ["events", "hat", "เมื่อฉันได้รับ [เปิดประตู]", "เริ่มสคริปต์เมื่อได้รับข้อความ"]
    ],
    script: "Sprite: ผู้เล่น\nเมื่อ Sprite นี้ถูกคลิก\nกระจายข่าวสาร [เปิดประตู]\n\nSprite: ประตู\nเมื่อฉันได้รับ [เปิดประตู]\nซ่อน",
    result: "เมื่อคลิก Sprite ผู้เล่น จะส่งข้อความเปิดประตูไปยัง Sprite ประตู และประตูจะซ่อนตัว",
    reflection: "Broadcast ช่วยให้ Sprite หลายตัวสื่อสารกันได้โดยไม่ต้องรวมคำสั่งทั้งหมดไว้ในตัวละครเดียว",
    question: "บล็อกใดใช้รับข้อความ Broadcast",
    choices: ["เมื่อฉันได้รับ", "กระจายข่าวสาร", "พูด"],
    answer: 0
  },
  {
    title: "Control",
    thai: "การควบคุมลำดับและการทำซ้ำ",
    icon: "🔁",
    category: "Control",
    concept: "กลุ่ม Control ใช้ควบคุมการทำงานของโปรแกรม เช่น การรอ การทำซ้ำ และการเลือกทำงานตามเงื่อนไข บล็อกแบบ C-shape สามารถครอบคำสั่งอื่นไว้ภายในได้",
    blocks: [
      ["control", "stack", "รอ (1) วินาที", "หยุดรอเป็นเวลาที่กำหนด"],
      ["control", "c", "ทำซ้ำ (4) ครั้ง", "ทำคำสั่งภายในซ้ำตามจำนวนรอบ"],
      ["control", "c", "ทำซ้ำตลอด", "ทำคำสั่งภายในต่อเนื่องจนหยุดโปรแกรม"],
      ["control", "c", "ถ้า <เงื่อนไข> แล้ว มิฉะนั้น", "เลือกทำงานตามเงื่อนไข"],
      ["control", "c", "ทำซ้ำจนกระทั่ง <เงื่อนไข>", "ทำซ้ำจนกว่าเงื่อนไขจะเป็นจริง"]
    ],
    script: "เมื่อคลิกธงเขียว\nทำซ้ำ (4) ครั้ง\n    เคลื่อนที่ (50) ก้าว\n    หมุนตามเข็มนาฬิกา (90) องศา\n    รอ (0.2) วินาที",
    result: "ตัวละครเคลื่อนที่และหมุนครบ 4 รอบ เกิดเป็นเส้นทางรูปสี่เหลี่ยม",
    reflection: "การใช้ Repeat ช่วยลดจำนวนบล็อกที่ต้องวางซ้ำ และทำให้แก้ไขโปรแกรมได้ง่ายขึ้น",
    question: "หากต้องการให้ตัวละครเดินเป็นรูปสี่เหลี่ยม ควรทำซ้ำกี่ครั้ง",
    choices: ["4 ครั้ง", "3 ครั้ง", "90 ครั้ง"],
    answer: 0
  },
  {
    title: "Sensing",
    thai: "การตรวจจับและรับข้อมูล",
    icon: "👁️",
    category: "Sensing",
    concept: "กลุ่ม Sensing ทำให้โปรแกรมรับรู้ข้อมูลจากผู้ใช้และสภาพแวดล้อม เช่น การสัมผัส Sprite ตำแหน่งเมาส์ การกดแป้นพิมพ์ และคำตอบที่ผู้ใช้ป้อนเข้ามา",
    blocks: [
      ["sensing", "boolean", "กำลังสัมผัส [คริสตัล]?", "ตรวจสอบว่า Sprite สัมผัสวัตถุที่เลือกหรือไม่"],
      ["sensing", "reporter", "ตำแหน่ง x ของเมาส์", "รายงานพิกัดแนวนอนของเมาส์"],
      ["sensing", "boolean", "กดปุ่ม [space] อยู่?", "ตรวจสอบสถานะการกดแป้น"],
      ["sensing", "stack", "ถาม [คุณชื่ออะไร?] และรอ", "แสดงคำถามและรอคำตอบ"],
      ["sensing", "reporter", "คำตอบ", "เรียกดูข้อความที่ผู้ใช้ตอบ"]
    ],
    script: "เมื่อคลิกธงเขียว\nถาม [นักผจญภัยชื่ออะไร?] และรอ\nพูด (เชื่อม [ยินดีต้อนรับ ] กับ (คำตอบ)) เป็นเวลา (3) วินาที",
    result: "โปรแกรมถามชื่อผู้เล่น จากนั้นนำคำตอบมาต่อกับข้อความต้อนรับ",
    reflection: "การใช้ Sensing ทำให้โปรแกรมโต้ตอบกับผู้ใช้ได้ ไม่ได้ทำงานตามคำสั่งที่กำหนดไว้เพียงอย่างเดียว",
    question: "คำตอบที่ผู้ใช้พิมพ์หลังคำสั่ง Ask เก็บอยู่ในบล็อกใด",
    choices: ["คำตอบ", "ถามและรอ", "ตำแหน่ง x ของเมาส์"],
    answer: 0
  },
  {
    title: "Operators",
    thai: "ตัวดำเนินการ",
    icon: "➗",
    category: "Operators",
    concept: "กลุ่ม Operators ใช้คำนวณทางคณิตศาสตร์ เปรียบเทียบค่า และเชื่อมเงื่อนไข เช่น บวก ลบ คูณ หาร มากกว่า น้อยกว่า เท่ากับ AND OR และ NOT ผลลัพธ์สามารถนำไปใช้ตรวจสอบเงื่อนไขในเกมได้",
    blocks: [
      ["operators", "reporter", "( ) + ( ) / ( ) - ( )", "คำนวณการบวกและการลบ"],
      ["operators", "reporter", "( ) * ( ) / ( ) / ( )", "คำนวณการคูณและการหาร"],
      ["operators", "boolean", "( ) > ( ) / ( ) < ( ) / ( ) = ( )", "เปรียบเทียบค่าตัวเลขหรือข้อความ"],
      ["operators", "boolean", "<เงื่อนไข> และ <เงื่อนไข>", "เป็นจริงเมื่อทั้งสองเงื่อนไขเป็นจริง"],
      ["operators", "boolean", "<เงื่อนไข> หรือ <เงื่อนไข>", "เป็นจริงเมื่อมีอย่างน้อยหนึ่งเงื่อนไขเป็นจริง"],
      ["operators", "boolean", "ไม่ <เงื่อนไข>", "กลับค่าจริงเป็นเท็จหรือเท็จเป็นจริง"]
    ],
    script: "เมื่อคลิกธงเขียว\nถาม [7 + 3 ได้เท่าไร?] และรอ\nถ้า <(คำตอบ) = (10)> แล้ว\n    พูด [ถูกต้อง!] เป็นเวลา (2) วินาที\nมิฉะนั้น\n    พูด [ลองอีกครั้งนะ] เป็นเวลา (2) วินาที",
    result: "หากผู้เล่นตอบ 10 โปรแกรมจะแสดงข้อความว่าถูกต้อง หากตอบค่าอื่นจะแสดงข้อความให้ลองใหม่",
    reflection: "Operators ช่วยให้โปรแกรมคำนวณและตัดสินใจได้ ควรตรวจสอบชนิดข้อมูลและเงื่อนไขให้ถูกต้อง",
    question: "เงื่อนไข AND จะเป็นจริงเมื่อใด",
    choices: ["ทั้งสองเงื่อนไขเป็นจริง", "มีเงื่อนไขใดเงื่อนไขหนึ่งเป็นจริง", "ทั้งสองเงื่อนไขเป็นเท็จ"],
    answer: 0
  },
  {
    title: "Variables & Data",
    thai: "ตัวแปรและข้อมูล",
    icon: "📊",
    category: "Variables",
    concept: "ตัวแปรเป็นพื้นที่เก็บข้อมูลที่เปลี่ยนแปลงได้ เช่น คะแนน จำนวนคริสตัล หรือเวลา ส่วน List ใช้เก็บข้อมูลหลายรายการในชุดเดียว เหมาะสำหรับบันทึกสิ่งของหรือคำตอบภายในเกม",
    blocks: [
      ["variables", "stack", "กำหนด [คะแนน] เป็น (0)", "กำหนดค่าเริ่มต้นให้ตัวแปร"],
      ["variables", "stack", "เปลี่ยน [คะแนน] ทีละ (10)", "เพิ่มหรือลดค่าจากค่าปัจจุบัน"],
      ["variables", "stack", "เพิ่ม [คริสตัล] ลงใน [กระเป๋า]", "เพิ่มข้อมูลลงใน List"],
      ["variables", "stack", "ลบทั้งหมดออกจาก [กระเป๋า]", "ล้างรายการใน List"]
    ],
    script: "เมื่อคลิกธงเขียว\nกำหนด [คะแนน] เป็น (0)\nลบทั้งหมดออกจาก [กระเป๋า]\nเพิ่ม [คริสตัลสีฟ้า] ลงใน [กระเป๋า]\nเปลี่ยน [คะแนน] ทีละ (10)",
    result: "เมื่อเริ่มเกม คะแนนจะถูกตั้งเป็น 0 กระเป๋าจะถูกล้าง แล้วเพิ่มคริสตัลหนึ่งรายการและเพิ่มคะแนน 10 คะแนน",
    reflection: "การกำหนดค่าเริ่มต้นช่วยป้องกันคะแนนหรือข้อมูลค้างจากการเล่นรอบก่อน และ List ช่วยจัดเก็บข้อมูลหลายรายการ",
    question: "บล็อกใดใช้เพิ่มคะแนนจากค่าปัจจุบัน",
    choices: ["เปลี่ยน [คะแนน] ทีละ", "กำหนด [คะแนน] เป็น", "ลบทั้งหมดออกจาก List"],
    answer: 0
  },
  {
    title: "Application Project",
    thai: "MAGIC GARDEN: The Magical Quest",
    icon: "🪄",
    category: "Application",
    concept: "โครงงานเกมผจญภัยในสวนเวทมนตร์ ผู้เล่นควบคุมตัวละครด้วยปุ่มลูกศร พูดคุยกับ NPC เก็บคริสตัล ตอบคำถาม และทำภารกิจเพื่อสะสมคะแนน เกมนี้ประยุกต์ใช้ Motion, Looks, Sound, Events, Control, Sensing, Operators และ Variables ร่วมกัน",
    blocks: [
      ["events", "hat", "เมื่อคลิกธงเขียว", "เริ่มเกมและตั้งค่าข้อมูลเริ่มต้น"],
      ["variables", "stack", "กำหนด [คะแนน] เป็น (0)", "รีเซ็ตคะแนนเมื่อเริ่มเกม"],
      ["control", "c", "ทำซ้ำตลอด", "ตรวจสอบการกดปุ่มและการสัมผัสอย่างต่อเนื่อง"],
      ["sensing", "boolean", "กำลังกดปุ่ม [ลูกศรขวา]?", "ตรวจจับการควบคุมของผู้เล่น"],
      ["motion", "stack", "เปลี่ยน x ทีละ (5)", "เคลื่อนตัวละครไปทางขวา"],
      ["sensing", "boolean", "กำลังสัมผัส [คริสตัล]?", "ตรวจสอบการเก็บไอเทม"],
      ["variables", "stack", "เปลี่ยน [คะแนน] ทีละ (10)", "เพิ่มคะแนนเมื่อเก็บคริสตัล"]
    ],
    script: "สคริปต์ Player\nเมื่อคลิกธงเขียว\nไปที่ x: (0) y: (0)\nกำหนด [คะแนน] เป็น (0)\nทำซ้ำตลอด\n    ถ้า <กดปุ่ม [ลูกศรขวา] อยู่?> แล้ว\n        เปลี่ยน x ทีละ (5)\n    ถ้า <กดปุ่ม [ลูกศรซ้าย] อยู่?> แล้ว\n        เปลี่ยน x ทีละ (-5)\n    ถ้า <กำลังสัมผัส [คริสตัล]?> แล้ว\n        เปลี่ยน [คะแนน] ทีละ (10)\n        กระจายข่าวสาร [เก็บคริสตัล]\n\nสคริปต์ Crystal\nเมื่อฉันได้รับ [เก็บคริสตัล]\nเริ่มเสียง [pop]\nไปยังตำแหน่งสุ่ม",
    result: "ผู้เล่นเคลื่อนที่ด้วยปุ่มลูกศร เมื่อสัมผัสคริสตัลจะได้รับ 10 คะแนน มีเสียงตอบสนองและคริสตัลย้ายไปยังตำแหน่งใหม่",
    reflection: "เกมหนึ่งเกมเกิดจากบล็อกหลายหมวดทำงานร่วมกัน การแยกสคริปต์ตามหน้าที่ของ Sprite ทำให้ตรวจสอบและแก้ไขได้ง่าย",
    question: "ระบบคะแนนในเกม MAGIC GARDEN ควรใช้สิ่งใดเก็บค่า",
    choices: ["ตัวแปร", "Backdrop", "เสียง"],
    answer: 0
  }
];

const profile = {
  name: "นางสาวกชกร สมภักดี",
  faculty: "คณะศึกษาศาสตร์",
  major: "เทคโนโลยีการศึกษาและคอมพิวเตอร์",
  university: "มหาวิทยาลัยศรีนครินทรวิโรฒ",
  course: "ETC311 Block Code",
  instructor: "อาจารย์สุภโชค เรืองศรี",
  year: "2569"
};

const app = document.getElementById("app");
const nav = document.getElementById("mainNav");

const esc = s => String(s).replace(/[&<>"']/g, c => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}[c]));

function setActive(page) {
  document.querySelectorAll(".main-nav a").forEach(a => {
    a.classList.toggle("active", a.dataset.page === page);
  });

  if (nav) nav.classList.remove("open");
}

const catKey = l =>
  ({ "พื้นฐาน": "basic" })[l.category] || l.category.toLowerCase();

const seen = () => {
  try {
    return JSON.parse(localStorage.getItem("mgSeen") || "[]");
  } catch (e) {
    return [];
  }
};

const markSeen = n => {
  try {
    const a = seen();
    if (!a.includes(n)) {
      a.push(n);
      localStorage.setItem("mgSeen", JSON.stringify(a));
    }
  } catch (e) {}
};

/* แสดงภาพหน้าจอจาก assets/screenshots และสำรองที่โฟลเดอร์หลัก */


/* ระบบแสดงรูปโปรไฟล์ */
function profileImageHTML() {
  return `
    <img
      class="profile-image"
      src="./profile.webp"
      alt="รูปผู้จัดทำ"
      loading="lazy"
      onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
    >
    <div
      class="profile-image-missing"
      style="
        display:none;
        width:100%;
        min-height:260px;
        align-items:center;
        justify-content:center;
        flex-direction:column;
        gap:10px;
        background:#f3e8f0;
        color:#6a4267;
        text-align:center;
        padding:20px;
      "
    >
      <span style="font-size:42px">🌷</span>
      <strong>MAGIC GARDEN</strong>
      <span>ไม่พบไฟล์ profile.webp</span>
    </div>
  `;
}

/* ระบบโหลดรูปโปรไฟล์สำหรับ GitHub Pages */

function profileImageHTML() {
  return `
    <img
      src="https://kotchakornsompakdee-eng.github.io/magic-garden/profile.webp"
      alt="รูปผู้จัดทำ"
      class="profile-image"
      style="display:block;width:100%;max-width:320px;height:auto;object-fit:cover;border-radius:18px;margin:auto;"
      onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
    >
    <div
      class="profile-image-missing"
      style="display:none;min-height:260px;align-items:center;justify-content:center;flex-direction:column;gap:10px;text-align:center;"
    >
      <span style="font-size:42px">🌷</span>
      <strong>MAGIC GARDEN</strong>
      <span>ไม่พบไฟล์ profile.webp</span>
    </div>
  `;
}


function portfolio() {
  return `
    <section>
      <div class="portrait-wrap">
        ${profileImageHTML()}
        <span class="portrait-note">
          The creator · Academic portfolio
        </span>
      </div>
    </section>
  `;
}
const gardenArt = `
<svg viewBox="0 0 400 480" role="img" aria-label="ภาพสวนเวทมนตร์เชิงพฤกษศาสตร์" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2e1740"/>
      <stop offset=".6" stop-color="#6a2c7e"/>
      <stop offset="1" stop-color="#d6486f"/>
    </linearGradient>
    <radialGradient id="moonG">
      <stop offset="0" stop-color="#fff6d8"/>
      <stop offset="1" stop-color="#f6c75a"/>
    </radialGradient>
    <g id="flower">
      <g fill="currentColor" opacity=".92">
        <ellipse cx="0" cy="-13" rx="7" ry="13"/>
        <ellipse cx="0" cy="-13" rx="7" ry="13" transform="rotate(60)"/>
        <ellipse cx="0" cy="-13" rx="7" ry="13" transform="rotate(120)"/>
        <ellipse cx="0" cy="-13" rx="7" ry="13" transform="rotate(180)"/>
        <ellipse cx="0" cy="-13" rx="7" ry="13" transform="rotate(240)"/>
        <ellipse cx="0" cy="-13" rx="7" ry="13" transform="rotate(300)"/>
      </g>
      <circle r="6" fill="#ffd98a"/>
    </g>
    <path id="leaf" d="M0 0C10-14 24-14 34 0C24 14 10 14 0 0Z" fill="none" stroke="#e7c06f" stroke-width="1.4"/>
  </defs>

  <path d="M20 480V190C20 80 100 14 200 14S380 80 380 190V480Z" fill="url(#sky)" stroke="#c8963e" stroke-width="3"/>
  <path d="M40 480V192C40 92 110 32 200 32S360 92 360 192V480Z" fill="none" stroke="#e7c06f" stroke-width="1" stroke-dasharray="2 6"/>
  <circle cx="270" cy="120" r="34" fill="url(#moonG)"/>
  <circle cx="270" cy="120" r="48" fill="none" stroke="#ffe7a8" stroke-opacity=".5"/>

  <g fill="#fff4c6">
    <circle cx="110" cy="130" r="2"/>
    <circle cx="150" cy="80" r="1.6"/>
    <circle cx="320" cy="210" r="2"/>
    <circle cx="80" cy="240" r="1.5"/>
    <circle cx="225" cy="60" r="1.4"/>
  </g>

  <g stroke="#e7c06f" stroke-width="2" fill="none" stroke-linecap="round">
    <path d="M70 480C70 380 100 330 92 250"/>
    <path d="M130 480C135 400 120 360 140 300"/>
    <path d="M330 480C330 390 300 340 310 260"/>
    <path d="M270 480C262 410 285 370 266 310"/>
    <path d="M200 480V330"/>
  </g>

  <g>
    <use href="#leaf" transform="translate(80 400) rotate(-40)"/>
    <use href="#leaf" transform="translate(95 340) rotate(30)"/>
    <use href="#leaf" transform="translate(135 380) rotate(-150)"/>
    <use href="#leaf" transform="translate(320 400) rotate(-140)"/>
    <use href="#leaf" transform="translate(305 330) rotate(-30)"/>
    <use href="#leaf" transform="translate(268 390) rotate(-30)"/>
    <use href="#leaf" transform="translate(200 420) rotate(-60)"/>
    <use href="#leaf" transform="translate(200 390) rotate(-120)"/>
  </g>

  <use href="#flower" x="92" y="246" style="color:#ff7aa5"/>
  <use href="#flower" transform="translate(140 296) scale(.8)" style="color:#b57bff"/>
  <use href="#flower" x="310" y="256" style="color:#ffb347"/>
  <use href="#flower" transform="translate(266 306) scale(.8)" style="color:#ff7aa5"/>
  <use href="#flower" transform="translate(200 322) scale(1.1)" style="color:#8bd3ff"/>
</svg>`;

function home() {
  setActive("home");

  const done = seen().length;

  app.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <div class="eyebrow">A DIGITAL LEARNING EXPERIENCE</div>
        <h1>MAGIC <span>GARDEN</span></h1>
        <p>สวนแห่งการเรียนรู้ที่เปลี่ยนแนวคิดการเขียนโปรแกรมให้กลายเป็นการเดินทางสำรวจ ทดลอง และสร้างสรรค์ด้วย Scratch Block Coding</p>

        <div class="hero-meta">
          <span>ETC311 · BLOCK CODE</span>
          <span>10 CHAPTERS</span>
          <span>ACADEMIC PORTFOLIO</span>
        </div>

        <div class="hero-actions">
          <a class="btn btn-primary" href="#lessons">เข้าสู่บทเรียน</a>
          <a class="btn btn-outline" href="#portfolio">ดู Portfolio</a>
        </div>
      </div>

      <div class="hero-art">
        ${gardenArt}
        <div class="art-caption">A place where ideas grow</div>
      </div>
    </section>

    <section class="course-board" aria-label="ข้อมูลรายวิชา">
      <div class="course-main">
        <div class="eyebrow">COURSE · รายวิชา</div>
        <h2>ETC311 <em>Block Code</em></h2>
        <p>รายวิชาการเขียนโปรแกรมแบบบล็อกด้วย Scratch ตั้งแต่แนวคิดพื้นฐาน 9 หมวดคำสั่ง ไปจนถึงโครงงานเกม The Magical Quest</p>
        <div class="tags">
          <span>SCRATCH</span>
          <span>BLOCK CODING</span>
          <span>LEARNING DESIGN</span>
        </div>
      </div>

      <div class="course-cell hl">
        <small>อาจารย์ผู้สอน</small>
        <strong>${esc(profile.instructor)}</strong>
      </div>
      <div class="course-cell">
        <small>ปีการศึกษา</small>
        <strong>${esc(profile.year)}</strong>
      </div>
      <div class="course-cell">
        <small>สาขาวิชา</small>
        <strong>${esc(profile.major)}</strong>
      </div>
      <div class="course-cell">
        <small>สถาบัน</small>
        <strong>${esc(profile.university)}</strong>
      </div>
    </section>

    <div class="section-heading" style="margin-top:46px">
      <div>
        <div class="eyebrow">THE IDEA BEHIND THE GARDEN</div>
        <h2>เรียนรู้ด้วยการลงมือสร้าง</h2>
      </div>
      <p>จากการรู้จักบล็อกคำสั่ง สู่การคิดเป็นลำดับ ทดลอง และพัฒนาเป็นชิ้นงานที่เล่นได้จริง</p>
    </div>

    <div class="cells cells-4">
      <div class="cell c-basic">
        <div class="no">10</div>
        <h3>บทเรียนและโครงงาน</h3>
        <p>ครบทุกบทตั้งแต่พื้นฐานจนถึงเกม</p>
      </div>
      <div class="cell c-sound">
        <div class="no">9</div>
        <h3>หมวดความรู้</h3>
        <p>Motion ถึง Variables</p>
      </div>
      <div class="cell c-control">
        <div class="no">1</div>
        <h3>Application Project</h3>
        <p>เกมที่เล่นได้จริงบน Scratch</p>
      </div>
      <div class="cell c-sensing">
        <div class="no">${done}/10</div>
        <h3>บทที่เรียนแล้ว</h3>
        <p>ติดตามความคืบหน้าของคุณ</p>
      </div>
    </div>

    <div class="section-heading">
      <div>
        <div class="eyebrow">YOUR LEARNING JOURNEY</div>
        <h2>เส้นทางการเรียนรู้</h2>
      </div>
      <p>เรียนรู้พื้นฐานและต่อยอดสู่การสร้างเกม</p>
    </div>

    <div class="lesson-grid">
      ${lessons.map((l, i) => card(l, i)).join("")}
    </div>

    <section class="application-hero" style="margin-top:60px">
      <div class="eyebrow">APPLICATION PROJECT · LESSON 10</div>
      <h1>THE MAGICAL QUEST</h1>
      <p>เกมผจญภัยในสวนเวทมนตร์ที่ผสานการเคลื่อนที่ การตรวจจับ การควบคุม ตัวแปร คะแนน และเสียงเข้าด้วยกัน</p>
      <a class="btn btn-gold" href="#application">ดูรายละเอียดโครงงาน</a>
    </section>

    <section class="feature-band">
      <div>
        <div class="eyebrow">LEARN · EXPLORE · CREATE</div>
        <h2>Every block<br>begins a story.</h2>
        <p>MAGIC GARDEN ออกแบบให้บทเรียนแต่ละบทเป็นส่วนหนึ่งของเส้นทางเดียวกัน ตั้งแต่แนวคิดพื้นฐานไปจนถึงการประยุกต์ใช้ความรู้ในเกม The Magical Quest</p>
        <a class="btn btn-primary" href="#lessons">สำรวจ Digital Library</a>
      </div>
      <div class="feature-index">
        10
        <span>CHAPTERS</span>
      </div>
    </section>
  `;
}

function card(l, i) {
  const isDone = seen().includes(i + 1);

  return `
    <a class="lesson-card c-${catKey(l)} ${isDone ? "done" : ""}" href="#lesson-${i + 1}">
      <span class="lesson-top">
        <span class="lesson-number">${(i + 1).toString().padStart(2, "0")}</span>
        <span class="chip">${esc(l.category)}</span>
      </span>

      <span class="lesson-copy">
        <h3>${esc(l.title)}</h3>
        <p>${esc(l.thai)}</p>
      </span>

      <span class="done-mark">${isDone ? "✓ เรียนแล้ว" : "ยังไม่ได้เรียน"}</span>
    </a>
  `;
}

function portfolio() {
  setActive("portfolio");

  app.innerHTML = `
    <div class="page-title">
      <div class="eyebrow">ABOUT THE CREATOR</div>
      <h1>Portfolio</h1>
      <p>แฟ้มสะสมผลงานการเรียนรู้และพัฒนาสื่อการเรียนรู้ด้วย Block Coding รวบรวมแนวคิด กระบวนการสร้างสรรค์ และผลงานที่พัฒนาขึ้น</p>
    </div>

    <div class="profile-layout">
      <aside class="profile-card">
        <div class="portrait-wrap">
          ${profileImageHTML()}
          <span class="portrait-note">The creator · Academic portfolio</span>
        </div>

        <div class="eyebrow">CREATOR PROFILE</div>
        <h2>${esc(profile.name)}</h2>
        <p>${esc(profile.major)}</p>

        <div class="skill-tags">
          <span>Scratch</span>
          <span>Block Coding</span>
          <span>Learning Design</span>
        </div>
      </aside>

      <div class="profile-details">
        <div class="eyebrow">PERSONAL INFORMATION</div>
        <h2>ข้อมูลผู้จัดทำ</h2>

        <div class="detail-grid">
          <div class="detail">
            <small>คณะ</small>
            <strong>${esc(profile.faculty)}</strong>
          </div>
          <div class="detail">
            <small>สาขาวิชา</small>
            <strong>${esc(profile.major)}</strong>
          </div>
          <div class="detail">
            <small>สถาบัน</small>
            <strong>${esc(profile.university)}</strong>
          </div>
          <div class="detail">
            <small>รายวิชา</small>
            <strong>${esc(profile.course)}</strong>
          </div>
          <div class="detail">
            <small>อาจารย์ผู้สอน</small>
            <strong>${esc(profile.instructor)}</strong>
          </div>
          <div class="detail">
            <small>ปีการศึกษา</small>
            <strong>${esc(profile.year)}</strong>
          </div>
        </div>
      </div>
    </div>

    <section class="panel">
      <div class="eyebrow">PROJECT OVERVIEW</div>
      <h2>เกี่ยวกับผลงาน MAGIC GARDEN</h2>
      <p>MAGIC GARDEN เป็นเว็บไซต์ Portfolio และสื่อการเรียนรู้ที่ออกแบบให้ผู้เรียนทำความเข้าใจการเขียนโปรแกรมแบบบล็อกผ่านบทเรียน 10 ส่วน ตั้งแต่แนวคิดพื้นฐาน การใช้งานกลุ่มคำสั่ง Scratch ไปจนถึงการประยุกต์สร้างเกมการเรียนรู้</p>
    </section>

    <div class="split">
      <section class="cell c-sound">
        <div class="no">I</div>
        <h3>วัตถุประสงค์</h3>
        <p>เพื่อรวบรวมบทเรียน Block Coding อย่างเป็นระบบ และแสดงตัวอย่างการใช้คำสั่ง Scratch ที่ผู้เรียนสามารถศึกษาและทดลองทำตามได้</p>
      </section>

      <section class="cell c-basic">
        <div class="no">II</div>
        <h3>แนวคิดการออกแบบ</h3>
        <p>ใช้แนวคิดสวนเวทมนตร์เป็นธีมการเรียนรู้ เปลี่ยนการศึกษาคำสั่งโปรแกรมให้เป็นเส้นทางการเรียนรู้ที่มีเป้าหมายและผลงานปลายทาง</p>
      </section>
    </div>

    <section class="panel">
      <div class="eyebrow">LEARNING PROCESS</div>
      <h2>กระบวนการพัฒนาผลงาน</h2>

      <div class="timeline">
        <div class="timeline-item">
          <b>01 — ศึกษาและวางแผน</b>
          <p>กำหนดเนื้อหา 9 หมวดคำสั่งและออกแบบโครงสร้างบทเรียน</p>
        </div>
        <div class="timeline-item">
          <b>02 — สร้างตัวอย่าง Scratch</b>
          <p>สร้างสคริปต์ตัวอย่าง ทดลองการทำงาน และบันทึกภาพหน้าจอจริง</p>
        </div>
        <div class="timeline-item">
          <b>03 — พัฒนาเว็บไซต์</b>
          <p>จัดระบบบทเรียน Portfolio และการนำเสนอผลงานให้ใช้งานได้สะดวก</p>
        </div>
        <div class="timeline-item">
          <b>04 — ประยุกต์ใช้ความรู้</b>
          <p>นำคำสั่งจากบทเรียนมาสร้าง Application Project: MAGIC GARDEN</p>
        </div>
      </div>
    </section>
  `;
}

function lessonsPage() {
  setActive("lessons");

  app.innerHTML = `
    <div class="page-title">
      <div class="eyebrow">THE LEARNING LIBRARY · ETC311 BLOCK CODE</div>
      <h1>บทเรียน Block Coding</h1>
      <p>เลือกบทเรียนเพื่อศึกษาหลักการ คำสั่ง ตัวอย่างสคริปต์ และผลลัพธ์จากการทำงาน · อาจารย์ผู้สอน ${esc(profile.instructor)}</p>
    </div>

    <div class="lesson-grid">
      ${lessons.map((l, i) => card(l, i)).join("")}
    </div>
  `;
}

function blockClass(cat) {
  return ({
    events: "events",
    motion: "motion",
    looks: "looks",
    sound: "sound",
    control: "control",
    sensing: "sensing",
    operators: "operators",
    variables: "variables"
  })[cat] || "basic";
}

function renderLesson(i) {
  const l = lessons[i];

  if (!l) {
    home();
    return;
  }

  setActive("lessons");
  markSeen(i + 1);

  const n = String(i + 1).padStart(2, "0");

  const dots = lessons.map((_, k) => `
    <a
      class="c-${catKey(lessons[k])} ${k === i ? "now" : seen().includes(k + 1) ? "seen" : ""}"
      href="#lesson-${k + 1}"
      aria-label="บทที่ ${k + 1}"
    >${k + 1}</a>
  `).join("");

  const blockHTML = l.blocks.map(b => `
    <div class="block-row c-${blockClass(b[0])}">
      <div class="scratch-block ${blockClass(b[0])} ${b[1] === "hat" ? "hat" : ""}">
        ${esc(b[2])}
      </div>
      <div class="block-note">${esc(b[3])}</div>
    </div>
  `).join("");

  app.innerHTML = `
    <div class="progress c-${catKey(l)}" aria-label="เลือกบทเรียน">
      ${dots}
    </div>

    <div class="lesson-layout c-${catKey(l)}">
      <aside class="lesson-sidebar">
        <b>LESSON CONTENT</b>
        <a href="#concept">แนวคิด (Concept)</a>
        <a href="#block-description">คำอธิบายบล็อก (Block Description)</a>
        <a href="#example">ตัวอย่างสคริปต์ (Example)</a>
        <a href="#coding-evidence">หลักฐานจาก Scratch</a>
        <a href="#result">ผลลัพธ์ (Result)</a>
        <a href="#reflection">สะท้อนการเรียนรู้</a>
        <a href="#quiz">ทบทวนความรู้</a>
        <a href="#lessons">กลับรายการบทเรียน</a>
      </aside>

      <article class="lesson-content">
        <div class="lesson-banner">
          <div class="lesson-number">LESSON ${n} / 10 · ETC311 BLOCK CODE</div>
          <h1>${esc(l.title)}</h1>
          <p>${esc(l.thai)} • ${esc(l.category)}</p>
        </div>

        <section class="content-section" id="concept">
          <h2><i>01</i>Concept</h2>
          <p>${esc(l.concept)}</p>
        </section>

        <section class="content-section" id="block-description">
          <h2><i>02</i>Block Description</h2>
          <p>ตัวอย่างคำสั่งที่ใช้ในบทเรียน พร้อมหน้าที่ของแต่ละบล็อก</p>

          <div class="block-list">
            ${blockHTML}
          </div>

          <div class="note">
            สีของบล็อกใช้แยกกลุ่มคำสั่งเพื่อช่วยจำ ภาพบล็อกในส่วนนี้เป็นแผนภาพประกอบบทเรียน ไม่ใช่ภาพหน้าจอจากโปรแกรม Scratch
          </div>
        </section>

        <section class="content-section" id="example">
          <h2><i>03</i>Example — ลำดับบล็อกคำสั่ง</h2>
          <p>ใช้สคริปต์ด้านล่างเป็นแบบสำหรับลากบล็อกคำสั่งมาต่อใน Scratch</p>

          <div class="code-panel">
            <pre>${esc(l.script)}</pre>
          </div>

          <button class="copy-btn" onclick="copyScript(${i}, this)">
            คัดลอกลำดับคำสั่ง
          </button>

          <p class="note">
            การคัดลอกนี้เป็นข้อความอ้างอิงสำหรับสร้างบล็อกใน Scratch ไม่สามารถวางข้อความลงในพื้นที่โค้ด Scratch แล้วแปลงเป็นบล็อกอัตโนมัติได้
          </p>
        </section>

        <section class="content-section" id="coding-evidence">
          <h2><i>04</i>Coding Screenshot — หลักฐานจาก Scratch</h2>
          ${screenshotHTML(i + 1, `ภาพหน้าจอจริงจาก Scratch บทที่ ${i + 1}`)}
        </section>

        <div class="duo">
          <section class="content-section" id="result">
            <h2><i>05</i>Result</h2>
            <p>${esc(l.result)}</p>
          </section>

          <section class="content-section" id="reflection">
            <h2><i>06</i>Reflection</h2>
            <p>${esc(l.reflection)}</p>
          </section>
        </div>

        <section class="content-section" id="quiz">
          <h2><i>Quiz</i>ทบทวนความรู้</h2>
          <p><b>${esc(l.question)}</b></p>

          ${l.choices.map((c, j) => `
            <button class="quiz-option" onclick="checkAnswer(${i},${j},this)">
              ${String.fromCharCode(65 + j)}. ${esc(c)}
            </button>
          `).join("")}

          <div id="quizFeedback" class="feedback" aria-live="polite"></div>
        </section>

        <div class="prev-next">
          ${i > 0
            ? `<a class="btn btn-soft" href="#lesson-${i}">บทก่อนหน้า</a>`
            : `<a class="btn btn-soft" href="#lessons">บทเรียนทั้งหมด</a>`
          }

          ${i < 9
            ? `<a class="btn btn-primary" href="#lesson-${i + 2}">บทถัดไป</a>`
            : `<a class="btn btn-primary" href="#application">ไปยัง Application Project</a>`
          }
        </div>
      </article>
    </div>
  `;
}

function application() {
  setActive("application");
  markSeen(10);

  const items = [
    ["motion", "Motion + Control", "ควบคุมการเดินด้วยปุ่มลูกศร"],
    ["looks", "Looks + Sound", "แสดงบทสนทนาและเสียงตอบสนอง"],
    ["events", "Events", "ส่งข้อความเพื่อเริ่มและจบภารกิจ"],
    ["sensing", "Sensing", "ตรวจจับการสัมผัสระหว่างตัวละครกับคริสตัลและประตู"],
    ["operators", "Operators", "ตรวจสอบว่า Score มากกว่า 29 เพื่อปลดล็อกประตู"],
    ["variables", "Variables", "เก็บคะแนนรวมและเพิ่มคะแนนเมื่อเก็บคริสตัล"]
  ];

  app.innerHTML = `
    <div class="application-hero">
      <div class="eyebrow">LESSON 10 • APPLICATION PROJECT • ETC311 BLOCK CODE</div>
      <h1>MAGIC GARDEN:<br>THE MAGICAL QUEST</h1>
      <p>เกมผจญภัยในสวนเวทมนตร์ ผู้เล่นควบคุมตัวละครด้วยปุ่มลูกศรเพื่อเก็บคริสตัล 3 ชิ้น สะสมคะแนน และปลดล็อกประตูเพื่อเข้าสู่หน้าชนะเกม</p>
    </div>

    <div class="section-heading">
      <div>
        <div class="eyebrow">GAME CONCEPT</div>
        <h2>แนวคิดและเป้าหมายของเกม</h2>
      </div>
    </div>

    <div class="cells cells-4">
      <section class="cell c-basic">
        <div class="no">I</div>
        <h3>บทบาทผู้เล่น</h3>
        <p>ควบคุมตัวละครด้วยปุ่มลูกศรเพื่อเดินสำรวจสวนและเก็บคริสตัล</p>
      </section>

      <section class="cell c-sound">
        <div class="no">II</div>
        <h3>เป้าหมาย</h3>
        <p>เก็บคริสตัลแต่ละชิ้นเพื่อรับคะแนน</p>
      </section>

      <section class="cell c-control">
        <div class="no">III</div>
        <h3>ภารกิจ</h3>
        <p>เก็บคริสตัลทั้ง 3 ชิ้นเพื่อให้คะแนนถึง 30 แล้วปลดล็อกประตู</p>
      </section>

      <section class="cell c-sensing">
        <div class="no">IV</div>
        <h3>ผลลัพธ์</h3>
        <p>เมื่อเก็บคริสตัลครบ ประตูจะเปิดและแสดงหน้าชนะเกม ผู้เล่นสามารถเริ่มใหม่ได้</p>
      </section>
    </div>

    <section class="panel">
      <div class="eyebrow">SCRATCH IMPLEMENTATION</div>
      <h2>แผนการใช้บล็อกคำสั่ง</h2>

      <div class="block-list">
        ${items.map(x => `
          <div class="block-row c-${x[0]}">
            <div class="scratch-block ${x[0]}">${x[1]}</div>
            <div class="block-note">${x[2]}</div>
          </div>
        `).join("")}
      </div>
    </section>

    <section class="panel">
      <h2>หลักฐานผลงานจาก Scratch</h2>
      <p>ภาพหน้าจอโปรเจกต์ MAGIC GARDEN ที่ใช้แสดงตัวอย่างผลงานในบทที่ 10</p>

      ${screenshotHTML(10, "ภาพหน้าจอโปรเจกต์ MAGIC GARDEN จาก Scratch")}

      <div class="note">ภาพนี้เป็นหลักฐานหน้าจอที่ผู้จัดทำบันทึกจาก Scratch</div>
    </section>

    <section class="panel" id="scratch-game">
      <h2>ทดลองเล่นเกม MAGIC GARDEN</h2>
      <p>ทดลองเล่นเกมจริงผ่าน Scratch โดยใช้ปุ่มควบคุมตามที่กำหนดในโปรเจกต์</p>

      <div class="note">
        วิธีเล่น: ใช้ปุ่มลูกศรควบคุมตัวละคร เดินสำรวจสวน เก็บคริสตัลให้ครบ 3 ชิ้นเพื่อสะสมคะแนน 30 คะแนน และปลดล็อกประตูสู่หน้าชนะเกม
      </div>

      <div style="width:100%;max-width:900px;margin:22px auto;">
        <iframe
          src="https://scratch.mit.edu/projects/1450227938/embed"
          width="100%"
          height="550"
          allowtransparency="true"
          frameborder="0"
          scrolling="no"
          allowfullscreen
          title="เกม MAGIC GARDEN บน Scratch"
        ></iframe>
      </div>

      <p class="note">
        <a class="btn btn-primary" href="https://scratch.mit.edu/projects/1450227938/" target="_blank" rel="noopener noreferrer">
          เปิดโปรเจกต์บน Scratch
        </a>
        <br><br>
        หากเกมไม่แสดงในเว็บไซต์ ให้เปิดโปรเจกต์โดยตรงที่
        <a href="https://scratch.mit.edu/projects/1450227938/" target="_blank" rel="noopener noreferrer">
          <u>Scratch – MAGIC GARDEN</u>
        </a>
      </p>
    </section>
  `;
}

async function copyScript(i, btn) {
  if (!lessons[i]) return;

  const originalText = btn.textContent;

  try {
    await navigator.clipboard.writeText(lessons[i].script);
    btn.textContent = "คัดลอกแล้ว!";
  } catch (error) {
    const textarea = document.createElement("textarea");
    textarea.value = lessons[i].script;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";

    document.body.appendChild(textarea);
    textarea.select();

    try {
      document.execCommand("copy");
      btn.textContent = "คัดลอกแล้ว!";
    } catch (copyError) {
      btn.textContent = "คัดลอกไม่สำเร็จ กรุณาคัดลอกเอง";
    }

    textarea.remove();
  }

  setTimeout(() => {
    btn.textContent = originalText;
  }, 2500);
}

function checkAnswer(i, j, btn) {
  const l = lessons[i];
  const f = document.getElementById("quizFeedback");
  const opts = document.querySelectorAll(".quiz-option");

  if (!l || !f) return;

  opts.forEach(o => o.classList.remove("wrong", "right"));

  if (j === l.answer) {
    btn.classList.add("right");
    f.textContent = "ถูกต้อง! เข้าใจบทเรียนแล้ว";
  } else {
    btn.classList.add("wrong");
    f.textContent = "ยังไม่ถูกต้อง ลองทบทวนเนื้อหาแล้วตอบอีกครั้ง";
  }
}

function route() {
  const h = location.hash || "#home";

  if (document.getElementById(h.slice(1))) return;

  if (h === "#home") {
    home();
  } else if (h === "#portfolio") {
    portfolio();
  } else if (h === "#lessons") {
    lessonsPage();
  } else if (h === "#application") {
    application();
  } else if (h.startsWith("#lesson-")) {
    const lessonNumber = parseInt(h.split("-")[1], 10);
    renderLesson(lessonNumber - 1);
  } else {
    home();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ปุ่มเมนูสำหรับมือถือ */
const menuToggle = document.getElementById("menuToggle");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

/* เปลี่ยนหน้าเมื่อกดเมนู */
window.addEventListener("hashchange", route);

/* ปุ่มกลับด้านบน */
const backTop = document.getElementById("backTop");

if (backTop) {
  window.addEventListener("scroll", () => {
    backTop.classList.toggle("show", window.scrollY > 450);
  });

  backTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* เริ่มต้นเว็บไซต์ */
route();
