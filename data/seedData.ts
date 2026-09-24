import { Section, Word, Question } from '../types';

export const SEED_SECTIONS: Section[] = [
  {
    "id": "sec-2",
    "title": "Adjectives",
    "title_ar": "الصفات",
    "description": "Comprehensive vocabulary and expressions for Adjectives.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الصفات.",
    "order_index": 1,
    "prerequisite_section_id": null,
    "passing_score": 80,
    "difficulty": "beginner",
    "icon": "color-wand",
    "color": "#10B981",
    "total_words": 76
  },
  {
    "id": "sec-3",
    "title": "Adverbs",
    "title_ar": "الأحوال",
    "description": "Comprehensive vocabulary and expressions for Adverbs.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الأحوال.",
    "order_index": 2,
    "prerequisite_section_id": "sec-2",
    "passing_score": 80,
    "difficulty": "beginner",
    "icon": "speedometer",
    "color": "#F59E0B",
    "total_words": 25
  },
  {
    "id": "sec-4",
    "title": "Family",
    "title_ar": "العائلة",
    "description": "Comprehensive vocabulary and expressions for Family.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم العائلة.",
    "order_index": 3,
    "prerequisite_section_id": "sec-3",
    "passing_score": 80,
    "difficulty": "beginner",
    "icon": "people",
    "color": "#EC4899",
    "total_words": 53
  },
  {
    "id": "sec-5",
    "title": "Marriage",
    "title_ar": "الزواج",
    "description": "Comprehensive vocabulary and expressions for Marriage.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الزواج.",
    "order_index": 4,
    "prerequisite_section_id": "sec-4",
    "passing_score": 80,
    "difficulty": "beginner",
    "icon": "heart",
    "color": "#EF4444",
    "total_words": 32
  },
  {
    "id": "sec-6",
    "title": "Body Organs",
    "title_ar": "أعضاء الجسم",
    "description": "Comprehensive vocabulary and expressions for Body Organs.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم أعضاء الجسم.",
    "order_index": 5,
    "prerequisite_section_id": "sec-5",
    "passing_score": 80,
    "difficulty": "beginner",
    "icon": "fitness",
    "color": "#8B5CF6",
    "total_words": 41
  },
  {
    "id": "sec-7",
    "title": "Face Parts",
    "title_ar": "أجزاء الوجه",
    "description": "Comprehensive vocabulary and expressions for Face Parts.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم أجزاء الوجه.",
    "order_index": 6,
    "prerequisite_section_id": "sec-6",
    "passing_score": 80,
    "difficulty": "beginner",
    "icon": "happy",
    "color": "#3B82F6",
    "total_words": 21
  },
  {
    "id": "sec-8",
    "title": "Hand Parts",
    "title_ar": "أجزاء اليد",
    "description": "Comprehensive vocabulary and expressions for Hand Parts.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم أجزاء اليد.",
    "order_index": 7,
    "prerequisite_section_id": "sec-7",
    "passing_score": 80,
    "difficulty": "beginner",
    "icon": "hand-left",
    "color": "#06B6D4",
    "total_words": 11
  },
  {
    "id": "sec-9",
    "title": "Diseases",
    "title_ar": "الأمراض",
    "description": "Comprehensive vocabulary and expressions for Diseases.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الأمراض.",
    "order_index": 8,
    "prerequisite_section_id": "sec-8",
    "passing_score": 80,
    "difficulty": "beginner",
    "icon": "medkit",
    "color": "#DC2626",
    "total_words": 52
  },
  {
    "id": "sec-10",
    "title": "Days & Months",
    "title_ar": "الأيام و الشهور",
    "description": "Comprehensive vocabulary and expressions for Days & Months.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الأيام و الشهور.",
    "order_index": 9,
    "prerequisite_section_id": "sec-9",
    "passing_score": 80,
    "difficulty": "beginner",
    "icon": "calendar",
    "color": "#059669",
    "total_words": 41
  },
  {
    "id": "sec-11",
    "title": "Hijri Months",
    "title_ar": "الشهور الهجرية",
    "description": "Comprehensive vocabulary and expressions for Hijri Months.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الشهور الهجرية.",
    "order_index": 10,
    "prerequisite_section_id": "sec-10",
    "passing_score": 80,
    "difficulty": "beginner",
    "icon": "moon",
    "color": "#0D9488",
    "total_words": 12
  },
  {
    "id": "sec-12",
    "title": "Time",
    "title_ar": "الوقت",
    "description": "Comprehensive vocabulary and expressions for Time.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الوقت.",
    "order_index": 11,
    "prerequisite_section_id": "sec-11",
    "passing_score": 80,
    "difficulty": "beginner",
    "icon": "time",
    "color": "#D97706",
    "total_words": 0
  },
  {
    "id": "sec-13",
    "title": "Clothes",
    "title_ar": "الملابس",
    "description": "Comprehensive vocabulary and expressions for Clothes.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الملابس.",
    "order_index": 12,
    "prerequisite_section_id": "sec-12",
    "passing_score": 80,
    "difficulty": "beginner",
    "icon": "shirt",
    "color": "#E11D48",
    "total_words": 7
  },
  {
    "id": "sec-14",
    "title": "People Description",
    "title_ar": "وصف الناس",
    "description": "Comprehensive vocabulary and expressions for People Description.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم وصف الناس.",
    "order_index": 13,
    "prerequisite_section_id": "sec-13",
    "passing_score": 80,
    "difficulty": "beginner",
    "icon": "person",
    "color": "#7C3AED",
    "total_words": 0
  },
  {
    "id": "sec-15",
    "title": "Sports",
    "title_ar": "الرياضة",
    "description": "Comprehensive vocabulary and expressions for Sports.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الرياضة.",
    "order_index": 14,
    "prerequisite_section_id": "sec-14",
    "passing_score": 80,
    "difficulty": "beginner",
    "icon": "trophy",
    "color": "#EA580C",
    "total_words": 5
  },
  {
    "id": "sec-16",
    "title": "Soccer",
    "title_ar": "كرة القدم",
    "description": "Comprehensive vocabulary and expressions for Soccer.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم كرة القدم.",
    "order_index": 15,
    "prerequisite_section_id": "sec-15",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "football",
    "color": "#16A34A",
    "total_words": 6
  },
  {
    "id": "sec-17",
    "title": "Gym & Training",
    "title_ar": "الجيم و التمرين",
    "description": "Comprehensive vocabulary and expressions for Gym & Training.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الجيم و التمرين.",
    "order_index": 16,
    "prerequisite_section_id": "sec-16",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "barbell",
    "color": "#B91C1C",
    "total_words": 5
  },
  {
    "id": "sec-18",
    "title": "Car Parts",
    "title_ar": "أجزاء السيارة",
    "description": "Comprehensive vocabulary and expressions for Car Parts.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم أجزاء السيارة.",
    "order_index": 17,
    "prerequisite_section_id": "sec-17",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "car-sport",
    "color": "#475569",
    "total_words": 0
  },
  {
    "id": "sec-19",
    "title": "Transportation",
    "title_ar": "وسائل المواصلات",
    "description": "Comprehensive vocabulary and expressions for Transportation.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم وسائل المواصلات.",
    "order_index": 18,
    "prerequisite_section_id": "sec-18",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "bus",
    "color": "#2563EB",
    "total_words": 7
  },
  {
    "id": "sec-20",
    "title": "House & Furniture",
    "title_ar": "المنزل و الأثاث",
    "description": "Comprehensive vocabulary and expressions for House & Furniture.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم المنزل و الأثاث.",
    "order_index": 19,
    "prerequisite_section_id": "sec-19",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "home",
    "color": "#78350F",
    "total_words": 5
  },
  {
    "id": "sec-21",
    "title": "Devices",
    "title_ar": "الأجهزة",
    "description": "Comprehensive vocabulary and expressions for Devices.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الأجهزة.",
    "order_index": 20,
    "prerequisite_section_id": "sec-20",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "phone-portrait",
    "color": "#0284C7",
    "total_words": 0
  },
  {
    "id": "sec-22",
    "title": "Kitchen Tools",
    "title_ar": "أدوات المطبخ",
    "description": "Comprehensive vocabulary and expressions for Kitchen Tools.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم أدوات المطبخ.",
    "order_index": 21,
    "prerequisite_section_id": "sec-21",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "restaurant",
    "color": "#CA8A04",
    "total_words": 8
  },
  {
    "id": "sec-23",
    "title": "Bathroom",
    "title_ar": "الحمام",
    "description": "Comprehensive vocabulary and expressions for Bathroom.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الحمام.",
    "order_index": 22,
    "prerequisite_section_id": "sec-22",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "water",
    "color": "#0891B2",
    "total_words": 5
  },
  {
    "id": "sec-24",
    "title": "Daily Routine",
    "title_ar": "الروتين اليومي",
    "description": "Comprehensive vocabulary and expressions for Daily Routine.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الروتين اليومي.",
    "order_index": 23,
    "prerequisite_section_id": "sec-23",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "alarm",
    "color": "#4F46E5",
    "total_words": 5
  },
  {
    "id": "sec-25",
    "title": "Jobs",
    "title_ar": "الوظائف",
    "description": "Comprehensive vocabulary and expressions for Jobs.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الوظائف.",
    "order_index": 24,
    "prerequisite_section_id": "sec-24",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "briefcase",
    "color": "#059669",
    "total_words": 7
  },
  {
    "id": "sec-26",
    "title": "Animals",
    "title_ar": "الحيوانات",
    "description": "Comprehensive vocabulary and expressions for Animals.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الحيوانات.",
    "order_index": 25,
    "prerequisite_section_id": "sec-25",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "paw",
    "color": "#9333EA",
    "total_words": 0
  },
  {
    "id": "sec-27",
    "title": "Birds",
    "title_ar": "الطيور",
    "description": "Comprehensive vocabulary and expressions for Birds.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الطيور.",
    "order_index": 26,
    "prerequisite_section_id": "sec-26",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "navigate",
    "color": "#38BDF8",
    "total_words": 0
  },
  {
    "id": "sec-28",
    "title": "Rebtiles",
    "title_ar": "الزواحف",
    "description": "Comprehensive vocabulary and expressions for Rebtiles.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الزواحف.",
    "order_index": 27,
    "prerequisite_section_id": "sec-27",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "bug",
    "color": "#65A30D",
    "total_words": 0
  },
  {
    "id": "sec-29",
    "title": "Insects",
    "title_ar": "الحشرات",
    "description": "Comprehensive vocabulary and expressions for Insects.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الحشرات.",
    "order_index": 28,
    "prerequisite_section_id": "sec-28",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "leaf",
    "color": "#84CC16",
    "total_words": 0
  },
  {
    "id": "sec-30",
    "title": "Makeup",
    "title_ar": "الميكب",
    "description": "Comprehensive vocabulary and expressions for Makeup.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الميكب.",
    "order_index": 29,
    "prerequisite_section_id": "sec-29",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "color-palette",
    "color": "#F43F5E",
    "total_words": 0
  },
  {
    "id": "sec-31",
    "title": "Accessories",
    "title_ar": "الإكسسوارات",
    "description": "Comprehensive vocabulary and expressions for Accessories.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الإكسسوارات.",
    "order_index": 30,
    "prerequisite_section_id": "sec-30",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "glasses",
    "color": "#FB923C",
    "total_words": 0
  },
  {
    "id": "sec-32",
    "title": "Materials",
    "title_ar": "المواد الخام",
    "description": "Comprehensive vocabulary and expressions for Materials.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم المواد الخام.",
    "order_index": 31,
    "prerequisite_section_id": "sec-31",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "cube",
    "color": "#64748B",
    "total_words": 0
  },
  {
    "id": "sec-33",
    "title": "Fruits",
    "title_ar": "الفواكه",
    "description": "Comprehensive vocabulary and expressions for Fruits.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الفواكه.",
    "order_index": 32,
    "prerequisite_section_id": "sec-32",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "nutrition",
    "color": "#F97316",
    "total_words": 0
  },
  {
    "id": "sec-34",
    "title": "Nuts",
    "title_ar": "المكسرات",
    "description": "Comprehensive vocabulary and expressions for Nuts.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم المكسرات.",
    "order_index": 33,
    "prerequisite_section_id": "sec-33",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "ellipse",
    "color": "#A16207",
    "total_words": 0
  },
  {
    "id": "sec-35",
    "title": "Vegetables",
    "title_ar": "الخضروات",
    "description": "Comprehensive vocabulary and expressions for Vegetables.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الخضروات.",
    "order_index": 34,
    "prerequisite_section_id": "sec-34",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "flower",
    "color": "#15803D",
    "total_words": 0
  },
  {
    "id": "sec-36",
    "title": "Food & Meals",
    "title_ar": "الطعام و الوجبات",
    "description": "Comprehensive vocabulary and expressions for Food & Meals.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الطعام و الوجبات.",
    "order_index": 35,
    "prerequisite_section_id": "sec-35",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "fast-food",
    "color": "#C2410C",
    "total_words": 7
  },
  {
    "id": "sec-37",
    "title": "Dairy",
    "title_ar": "منتجات الألبان",
    "description": "Comprehensive vocabulary and expressions for Dairy.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم منتجات الألبان.",
    "order_index": 36,
    "prerequisite_section_id": "sec-36",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "beaker",
    "color": "#60A5FA",
    "total_words": 0
  },
  {
    "id": "sec-38",
    "title": "Fish",
    "title_ar": "الأسماك",
    "description": "Comprehensive vocabulary and expressions for Fish.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الأسماك.",
    "order_index": 37,
    "prerequisite_section_id": "sec-37",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "fish",
    "color": "#0284C7",
    "total_words": 0
  },
  {
    "id": "sec-39",
    "title": "Drinks",
    "title_ar": "المشروبات",
    "description": "Comprehensive vocabulary and expressions for Drinks.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم المشروبات.",
    "order_index": 38,
    "prerequisite_section_id": "sec-38",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "wine",
    "color": "#E11D48",
    "total_words": 5
  },
  {
    "id": "sec-40",
    "title": "Sweets & Candy",
    "title_ar": "الحلويات",
    "description": "Comprehensive vocabulary and expressions for Sweets & Candy.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الحلويات.",
    "order_index": 39,
    "prerequisite_section_id": "sec-39",
    "passing_score": 80,
    "difficulty": "intermediate",
    "icon": "ice-cream",
    "color": "#F472B6",
    "total_words": 0
  },
  {
    "id": "sec-41",
    "title": "Cleaning",
    "title_ar": "التنظيف",
    "description": "Comprehensive vocabulary and expressions for Cleaning.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم التنظيف.",
    "order_index": 40,
    "prerequisite_section_id": "sec-40",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "sparkles",
    "color": "#06B6D4",
    "total_words": 6
  },
  {
    "id": "sec-42",
    "title": "Hygiene",
    "title_ar": "النظافة الشخصية",
    "description": "Comprehensive vocabulary and expressions for Hygiene.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم النظافة الشخصية.",
    "order_index": 41,
    "prerequisite_section_id": "sec-41",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "shield-checkmark",
    "color": "#10B981",
    "total_words": 0
  },
  {
    "id": "sec-43",
    "title": "Colors",
    "title_ar": "الألوان",
    "description": "Comprehensive vocabulary and expressions for Colors.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الألوان.",
    "order_index": 42,
    "prerequisite_section_id": "sec-42",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "color-fill",
    "color": "#A855F7",
    "total_words": 0
  },
  {
    "id": "sec-44",
    "title": "School",
    "title_ar": "المدرسة",
    "description": "Comprehensive vocabulary and expressions for School.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم المدرسة.",
    "order_index": 43,
    "prerequisite_section_id": "sec-43",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "school",
    "color": "#2563EB",
    "total_words": 6
  },
  {
    "id": "sec-45",
    "title": "School Subjects",
    "title_ar": "المواد الدراسية",
    "description": "Comprehensive vocabulary and expressions for School Subjects.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم المواد الدراسية.",
    "order_index": 44,
    "prerequisite_section_id": "sec-44",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "book",
    "color": "#4F46E5",
    "total_words": 0
  },
  {
    "id": "sec-46",
    "title": "Maths",
    "title_ar": "الرياضيات",
    "description": "Comprehensive vocabulary and expressions for Maths.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الرياضيات.",
    "order_index": 45,
    "prerequisite_section_id": "sec-45",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "calculator",
    "color": "#0D9488",
    "total_words": 6
  },
  {
    "id": "sec-47",
    "title": "Numbers",
    "title_ar": "الأعداد",
    "description": "Comprehensive vocabulary and expressions for Numbers.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الأعداد.",
    "order_index": 46,
    "prerequisite_section_id": "sec-46",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "keypad",
    "color": "#D97706",
    "total_words": 0
  },
  {
    "id": "sec-48",
    "title": "Space & Planets",
    "title_ar": "الفضاء و الكواكب",
    "description": "Comprehensive vocabulary and expressions for Space & Planets.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الفضاء و الكواكب.",
    "order_index": 47,
    "prerequisite_section_id": "sec-47",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "planet",
    "color": "#4338CA",
    "total_words": 0
  },
  {
    "id": "sec-49",
    "title": "Places",
    "title_ar": "الأماكن",
    "description": "Comprehensive vocabulary and expressions for Places.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الأماكن.",
    "order_index": 48,
    "prerequisite_section_id": "sec-48",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "location",
    "color": "#DC2626",
    "total_words": 0
  },
  {
    "id": "sec-50",
    "title": "Directions",
    "title_ar": "الإتجاهات",
    "description": "Comprehensive vocabulary and expressions for Directions.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الإتجاهات.",
    "order_index": 49,
    "prerequisite_section_id": "sec-49",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "compass",
    "color": "#0891B2",
    "total_words": 0
  },
  {
    "id": "sec-51",
    "title": "Herbs",
    "title_ar": "الأعشاب",
    "description": "Comprehensive vocabulary and expressions for Herbs.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الأعشاب.",
    "order_index": 50,
    "prerequisite_section_id": "sec-50",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "leaf-outline",
    "color": "#16A34A",
    "total_words": 0
  },
  {
    "id": "sec-52",
    "title": "Shopping",
    "title_ar": "التسوق",
    "description": "Comprehensive vocabulary and expressions for Shopping.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم التسوق.",
    "order_index": 51,
    "prerequisite_section_id": "sec-51",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "cart",
    "color": "#DB2777",
    "total_words": 8
  },
  {
    "id": "sec-53",
    "title": "Weather",
    "title_ar": "الطقس",
    "description": "Comprehensive vocabulary and expressions for Weather.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الطقس.",
    "order_index": 52,
    "prerequisite_section_id": "sec-52",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "cloudy-night",
    "color": "#0284C7",
    "total_words": 0
  },
  {
    "id": "sec-54",
    "title": "Geography",
    "title_ar": "الجغرافيا",
    "description": "Comprehensive vocabulary and expressions for Geography.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الجغرافيا.",
    "order_index": 53,
    "prerequisite_section_id": "sec-53",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "earth",
    "color": "#059669",
    "total_words": 0
  },
  {
    "id": "sec-55",
    "title": "Phenomena",
    "title_ar": "الظواهر الطبيعية",
    "description": "Comprehensive vocabulary and expressions for Phenomena.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الظواهر الطبيعية.",
    "order_index": 54,
    "prerequisite_section_id": "sec-54",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "thunderstorm",
    "color": "#7C3AED",
    "total_words": 0
  },
  {
    "id": "sec-56",
    "title": "Hotel",
    "title_ar": "الفندق",
    "description": "Comprehensive vocabulary and expressions for Hotel.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الفندق.",
    "order_index": 55,
    "prerequisite_section_id": "sec-55",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "bed",
    "color": "#9333EA",
    "total_words": 7
  },
  {
    "id": "sec-57",
    "title": "Business",
    "title_ar": "العمل",
    "description": "Comprehensive vocabulary and expressions for Business.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم العمل.",
    "order_index": 56,
    "prerequisite_section_id": "sec-56",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "cash",
    "color": "#2563EB",
    "total_words": 6
  },
  {
    "id": "sec-58",
    "title": "Computer",
    "title_ar": "الكمبيوتر",
    "description": "Comprehensive vocabulary and expressions for Computer.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الكمبيوتر.",
    "order_index": 57,
    "prerequisite_section_id": "sec-57",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "laptop",
    "color": "#0F172A",
    "total_words": 7
  },
  {
    "id": "sec-59",
    "title": "Islam",
    "title_ar": "الإسلام",
    "description": "Comprehensive vocabulary and expressions for Islam.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الإسلام.",
    "order_index": 58,
    "prerequisite_section_id": "sec-58",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "star-half",
    "color": "#047857",
    "total_words": 0
  },
  {
    "id": "sec-60",
    "title": "Countries",
    "title_ar": "الدول",
    "description": "Comprehensive vocabulary and expressions for Countries.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم الدول.",
    "order_index": 59,
    "prerequisite_section_id": "sec-59",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "flag",
    "color": "#B91C1C",
    "total_words": 0
  },
  {
    "id": "sec-61",
    "title": "Languages",
    "title_ar": "اللغات",
    "description": "Comprehensive vocabulary and expressions for Languages.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم اللغات.",
    "order_index": 60,
    "prerequisite_section_id": "sec-60",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "language",
    "color": "#D97706",
    "total_words": 0
  },
  {
    "id": "sec-62",
    "title": "Currency",
    "title_ar": "العملة",
    "description": "Comprehensive vocabulary and expressions for Currency.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم العملة.",
    "order_index": 61,
    "prerequisite_section_id": "sec-61",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "card",
    "color": "#15803D",
    "total_words": 0
  },
  {
    "id": "sec-63",
    "title": "Idioms",
    "title_ar": "أمثال شعبية",
    "description": "Comprehensive vocabulary and expressions for Idioms.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم أمثال شعبية.",
    "order_index": 62,
    "prerequisite_section_id": "sec-62",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "chatbubbles",
    "color": "#BE185D",
    "total_words": 0
  },
  {
    "id": "sec-64",
    "title": "Notes",
    "title_ar": "ملاحظات",
    "description": "Comprehensive vocabulary and expressions for Notes.",
    "description_ar": "كلمات ومصطلحات شاملة لقسم ملاحظات.",
    "order_index": 63,
    "prerequisite_section_id": "sec-63",
    "passing_score": 80,
    "difficulty": "advanced",
    "icon": "document-text",
    "color": "#475569",
    "total_words": 0
  }
];

export const SEED_WORDS: Word[] = [
  {
    "id": "w_sec-2_1",
    "section_id": "sec-2",
    "word": "New",
    "meaning": "جديد",
    "pronunciation": "/new/",
    "example": "I learned the meaning of \"New\".",
    "example_ar": "تعلمت معنى كلمة \"New\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_2",
    "section_id": "sec-2",
    "word": "Low",
    "meaning": "منخفض",
    "pronunciation": "/low/",
    "example": "I learned the meaning of \"Low\".",
    "example_ar": "تعلمت معنى كلمة \"Low\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_3",
    "section_id": "sec-2",
    "word": "High",
    "meaning": "عالي",
    "pronunciation": "/high/",
    "example": "I learned the meaning of \"High\".",
    "example_ar": "تعلمت معنى كلمة \"High\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_4",
    "section_id": "sec-2",
    "word": "Late",
    "meaning": "متأخر",
    "pronunciation": "/late/",
    "example": "I learned the meaning of \"Late\".",
    "example_ar": "تعلمت معنى كلمة \"Late\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_5",
    "section_id": "sec-2",
    "word": "Fine",
    "meaning": "حسن",
    "pronunciation": "/fine/",
    "example": "I learned the meaning of \"Fine\".",
    "example_ar": "تعلمت معنى كلمة \"Fine\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_6",
    "section_id": "sec-2",
    "word": "Clear",
    "meaning": "واضح",
    "pronunciation": "/clear/",
    "example": "I learned the meaning of \"Clear\".",
    "example_ar": "تعلمت معنى كلمة \"Clear\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_7",
    "section_id": "sec-2",
    "word": "Hard",
    "meaning": "صعب",
    "pronunciation": "/hard/",
    "example": "I learned the meaning of \"Hard\".",
    "example_ar": "تعلمت معنى كلمة \"Hard\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_8",
    "section_id": "sec-2",
    "word": "Easy",
    "meaning": "سهل",
    "pronunciation": "/easy/",
    "example": "I learned the meaning of \"Easy\".",
    "example_ar": "تعلمت معنى كلمة \"Easy\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_9",
    "section_id": "sec-2",
    "word": "Public",
    "meaning": "عام",
    "pronunciation": "/public/",
    "example": "I learned the meaning of \"Public\".",
    "example_ar": "تعلمت معنى كلمة \"Public\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_10",
    "section_id": "sec-2",
    "word": "Social",
    "meaning": "اجتماعي",
    "pronunciation": "/social/",
    "example": "I learned the meaning of \"Social\".",
    "example_ar": "تعلمت معنى كلمة \"Social\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_11",
    "section_id": "sec-2",
    "word": "Final",
    "meaning": "نهائي",
    "pronunciation": "/final/",
    "example": "I learned the meaning of \"Final\".",
    "example_ar": "تعلمت معنى كلمة \"Final\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_12",
    "section_id": "sec-2",
    "word": "Possible",
    "meaning": "ممكن",
    "pronunciation": "/possible/",
    "example": "I learned the meaning of \"Possible\".",
    "example_ar": "تعلمت معنى كلمة \"Possible\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_13",
    "section_id": "sec-2",
    "word": "Strong",
    "meaning": "قوي",
    "pronunciation": "/strong/",
    "example": "I learned the meaning of \"Strong\".",
    "example_ar": "تعلمت معنى كلمة \"Strong\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_14",
    "section_id": "sec-2",
    "word": "Right",
    "meaning": "صحيح",
    "pronunciation": "/right/",
    "example": "I learned the meaning of \"Right\".",
    "example_ar": "تعلمت معنى كلمة \"Right\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_15",
    "section_id": "sec-2",
    "word": "Wrong",
    "meaning": "خاطئ",
    "pronunciation": "/wrong/",
    "example": "I learned the meaning of \"Wrong\".",
    "example_ar": "تعلمت معنى كلمة \"Wrong\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_16",
    "section_id": "sec-2",
    "word": "Closed",
    "meaning": "مقفول",
    "pronunciation": "/closed/",
    "example": "I learned the meaning of \"Closed\".",
    "example_ar": "تعلمت معنى كلمة \"Closed\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_17",
    "section_id": "sec-2",
    "word": "Ready",
    "meaning": "جاهز",
    "pronunciation": "/ready/",
    "example": "I learned the meaning of \"Ready\".",
    "example_ar": "تعلمت معنى كلمة \"Ready\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_18",
    "section_id": "sec-2",
    "word": "Popular",
    "meaning": "شائع",
    "pronunciation": "/popular/",
    "example": "I learned the meaning of \"Popular\".",
    "example_ar": "تعلمت معنى كلمة \"Popular\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_19",
    "section_id": "sec-2",
    "word": "Simple",
    "meaning": "بسيط",
    "pronunciation": "/simple/",
    "example": "I learned the meaning of \"Simple\".",
    "example_ar": "تعلمت معنى كلمة \"Simple\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_20",
    "section_id": "sec-2",
    "word": "Great",
    "meaning": "عظيم",
    "pronunciation": "/great/",
    "example": "I learned the meaning of \"Great\".",
    "example_ar": "تعلمت معنى كلمة \"Great\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_21",
    "section_id": "sec-2",
    "word": "Dead",
    "meaning": "ميت",
    "pronunciation": "/dead/",
    "example": "I learned the meaning of \"Dead\".",
    "example_ar": "تعلمت معنى كلمة \"Dead\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_22",
    "section_id": "sec-2",
    "word": "Rich",
    "meaning": "غني",
    "pronunciation": "/rich/",
    "example": "I learned the meaning of \"Rich\".",
    "example_ar": "تعلمت معنى كلمة \"Rich\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_23",
    "section_id": "sec-2",
    "word": "Difficult",
    "meaning": "صعب",
    "pronunciation": "/difficult/",
    "example": "I learned the meaning of \"Difficult\".",
    "example_ar": "تعلمت معنى كلمة \"Difficult\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_24",
    "section_id": "sec-2",
    "word": "Poor",
    "meaning": "فقير",
    "pronunciation": "/poor/",
    "example": "I learned the meaning of \"Poor\".",
    "example_ar": "تعلمت معنى كلمة \"Poor\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_25",
    "section_id": "sec-2",
    "word": "Open",
    "meaning": "مفتوح",
    "pronunciation": "/open/",
    "example": "I learned the meaning of \"Open\".",
    "example_ar": "تعلمت معنى كلمة \"Open\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_26",
    "section_id": "sec-2",
    "word": "Tall",
    "meaning": "طويل",
    "pronunciation": "/tall/",
    "example": "I learned the meaning of \"Tall\".",
    "example_ar": "تعلمت معنى كلمة \"Tall\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_27",
    "section_id": "sec-2",
    "word": "Short",
    "meaning": "قصير",
    "pronunciation": "/short/",
    "example": "I learned the meaning of \"Short\".",
    "example_ar": "تعلمت معنى كلمة \"Short\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_28",
    "section_id": "sec-2",
    "word": "Fat",
    "meaning": "تخين",
    "pronunciation": "/fat/",
    "example": "I learned the meaning of \"Fat\".",
    "example_ar": "تعلمت معنى كلمة \"Fat\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_29",
    "section_id": "sec-2",
    "word": "Thin",
    "meaning": "رفيع",
    "pronunciation": "/thin/",
    "example": "I learned the meaning of \"Thin\".",
    "example_ar": "تعلمت معنى كلمة \"Thin\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_30",
    "section_id": "sec-2",
    "word": "Big",
    "meaning": "كبير",
    "pronunciation": "/big/",
    "example": "I learned the meaning of \"Big\".",
    "example_ar": "تعلمت معنى كلمة \"Big\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_31",
    "section_id": "sec-2",
    "word": "Small",
    "meaning": "صغير",
    "pronunciation": "/small/",
    "example": "I learned the meaning of \"Small\".",
    "example_ar": "تعلمت معنى كلمة \"Small\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_32",
    "section_id": "sec-2",
    "word": "Ugly",
    "meaning": "قبيح",
    "pronunciation": "/ugly/",
    "example": "I learned the meaning of \"Ugly\".",
    "example_ar": "تعلمت معنى كلمة \"Ugly\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_33",
    "section_id": "sec-2",
    "word": "Handsome",
    "meaning": "وسيم",
    "pronunciation": "/handsome/",
    "example": "I learned the meaning of \"Handsome\".",
    "example_ar": "تعلمت معنى كلمة \"Handsome\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_34",
    "section_id": "sec-2",
    "word": "Clean",
    "meaning": "نظيف",
    "pronunciation": "/clean/",
    "example": "I learned the meaning of \"Clean\".",
    "example_ar": "تعلمت معنى كلمة \"Clean\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_35",
    "section_id": "sec-2",
    "word": "Dirty",
    "meaning": "قذر",
    "pronunciation": "/dirty/",
    "example": "I learned the meaning of \"Dirty\".",
    "example_ar": "تعلمت معنى كلمة \"Dirty\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_36",
    "section_id": "sec-2",
    "word": "Good",
    "meaning": "جيد",
    "pronunciation": "/good/",
    "example": "I learned the meaning of \"Good\".",
    "example_ar": "تعلمت معنى كلمة \"Good\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_37",
    "section_id": "sec-2",
    "word": "Bad",
    "meaning": "سيئ",
    "pronunciation": "/bad/",
    "example": "I learned the meaning of \"Bad\".",
    "example_ar": "تعلمت معنى كلمة \"Bad\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_38",
    "section_id": "sec-2",
    "word": "Fast",
    "meaning": "سريع",
    "pronunciation": "/fast/",
    "example": "I learned the meaning of \"Fast\".",
    "example_ar": "تعلمت معنى كلمة \"Fast\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_39",
    "section_id": "sec-2",
    "word": "Slow",
    "meaning": "بطئ",
    "pronunciation": "/slow/",
    "example": "I learned the meaning of \"Slow\".",
    "example_ar": "تعلمت معنى كلمة \"Slow\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_40",
    "section_id": "sec-2",
    "word": "Intelligent",
    "meaning": "ذكي",
    "pronunciation": "/intelligent/",
    "example": "I learned the meaning of \"Intelligent\".",
    "example_ar": "تعلمت معنى كلمة \"Intelligent\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_41",
    "section_id": "sec-2",
    "word": "Stupid",
    "meaning": "غبي",
    "pronunciation": "/stupid/",
    "example": "I learned the meaning of \"Stupid\".",
    "example_ar": "تعلمت معنى كلمة \"Stupid\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_42",
    "section_id": "sec-2",
    "word": "Happy",
    "meaning": "سعيد",
    "pronunciation": "/happy/",
    "example": "I learned the meaning of \"Happy\".",
    "example_ar": "تعلمت معنى كلمة \"Happy\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_43",
    "section_id": "sec-2",
    "word": "Sad",
    "meaning": "حزين",
    "pronunciation": "/sad/",
    "example": "I learned the meaning of \"Sad\".",
    "example_ar": "تعلمت معنى كلمة \"Sad\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_44",
    "section_id": "sec-2",
    "word": "Active",
    "meaning": "نشيط",
    "pronunciation": "/active/",
    "example": "I learned the meaning of \"Active\".",
    "example_ar": "تعلمت معنى كلمة \"Active\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_45",
    "section_id": "sec-2",
    "word": "Lazy",
    "meaning": "كسول",
    "pronunciation": "/lazy/",
    "example": "I learned the meaning of \"Lazy\".",
    "example_ar": "تعلمت معنى كلمة \"Lazy\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_46",
    "section_id": "sec-2",
    "word": "Heavy",
    "meaning": "ثقيل",
    "pronunciation": "/heavy/",
    "example": "I learned the meaning of \"Heavy\".",
    "example_ar": "تعلمت معنى كلمة \"Heavy\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_47",
    "section_id": "sec-2",
    "word": "Light",
    "meaning": "خفيف",
    "pronunciation": "/light/",
    "example": "I learned the meaning of \"Light\".",
    "example_ar": "تعلمت معنى كلمة \"Light\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_48",
    "section_id": "sec-2",
    "word": "Generous",
    "meaning": "كريم",
    "pronunciation": "/generous/",
    "example": "I learned the meaning of \"Generous\".",
    "example_ar": "تعلمت معنى كلمة \"Generous\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_49",
    "section_id": "sec-2",
    "word": "Mean",
    "meaning": "بخيل",
    "pronunciation": "/mean/",
    "example": "I learned the meaning of \"Mean\".",
    "example_ar": "تعلمت معنى كلمة \"Mean\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_50",
    "section_id": "sec-2",
    "word": "Expensive",
    "meaning": "غالي",
    "pronunciation": "/expensive/",
    "example": "I learned the meaning of \"Expensive\".",
    "example_ar": "تعلمت معنى كلمة \"Expensive\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_51",
    "section_id": "sec-2",
    "word": "Cheap",
    "meaning": "رخيص",
    "pronunciation": "/cheap/",
    "example": "I learned the meaning of \"Cheap\".",
    "example_ar": "تعلمت معنى كلمة \"Cheap\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_52",
    "section_id": "sec-2",
    "word": "Pull",
    "meaning": "يسحب",
    "pronunciation": "/pull/",
    "example": "I learned the meaning of \"Pull\".",
    "example_ar": "تعلمت معنى كلمة \"Pull\".",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_53",
    "section_id": "sec-2",
    "word": "Push",
    "meaning": "يدفع",
    "pronunciation": "/push/",
    "example": "I learned the meaning of \"Push\".",
    "example_ar": "تعلمت معنى كلمة \"Push\".",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_54",
    "section_id": "sec-2",
    "word": "Happy / Delighted",
    "meaning": "سعيد (درجة أقوى)",
    "pronunciation": "/happy/",
    "example": "I learned the meaning of \"Happy\".",
    "example_ar": "تعلمت معنى كلمة \"Happy\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_55",
    "section_id": "sec-2",
    "word": "Tired / Exhausted",
    "meaning": "متعب / منهك",
    "pronunciation": "/tired/",
    "example": "I learned the meaning of \"Tired\".",
    "example_ar": "تعلمت معنى كلمة \"Tired\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_56",
    "section_id": "sec-2",
    "word": "Cold / Freezing",
    "meaning": "بارد / متجمد",
    "pronunciation": "/cold/",
    "example": "I learned the meaning of \"Cold\".",
    "example_ar": "تعلمت معنى كلمة \"Cold\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_57",
    "section_id": "sec-2",
    "word": "Sad / Devastated",
    "meaning": "حزين / محطم",
    "pronunciation": "/sad/",
    "example": "I learned the meaning of \"Sad\".",
    "example_ar": "تعلمت معنى كلمة \"Sad\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_58",
    "section_id": "sec-2",
    "word": "Funny / Hilarious",
    "meaning": "مرح / مضحك جداً",
    "pronunciation": "/funny/",
    "example": "I learned the meaning of \"Funny\".",
    "example_ar": "تعلمت معنى كلمة \"Funny\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_59",
    "section_id": "sec-2",
    "word": "Angry / Furious",
    "meaning": "غضبان / ثائر",
    "pronunciation": "/angry/",
    "example": "I learned the meaning of \"Angry\".",
    "example_ar": "تعلمت معنى كلمة \"Angry\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_60",
    "section_id": "sec-2",
    "word": "Scared / Terrified",
    "meaning": "خائف / مذعور",
    "pronunciation": "/scared/",
    "example": "I learned the meaning of \"Scared\".",
    "example_ar": "تعلمت معنى كلمة \"Scared\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_61",
    "section_id": "sec-2",
    "word": "Hot / Boiling",
    "meaning": "حار / يغلي",
    "pronunciation": "/hot/",
    "example": "I learned the meaning of \"Hot\".",
    "example_ar": "تعلمت معنى كلمة \"Hot\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_62",
    "section_id": "sec-2",
    "word": "Hungry / Starving",
    "meaning": "جوعان / يتضور جوعاً",
    "pronunciation": "/hungry/",
    "example": "I learned the meaning of \"Hungry\".",
    "example_ar": "تعلمت معنى كلمة \"Hungry\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_63",
    "section_id": "sec-2",
    "word": "Clean / Spotless",
    "meaning": "نظيف / ناصع البياض والنظافة",
    "pronunciation": "/clean/",
    "example": "I learned the meaning of \"Clean\".",
    "example_ar": "تعلمت معنى كلمة \"Clean\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_64",
    "section_id": "sec-2",
    "word": "Dirty / Filthy",
    "meaning": "قذر / شديد القذارة",
    "pronunciation": "/dirty/",
    "example": "I learned the meaning of \"Dirty\".",
    "example_ar": "تعلمت معنى كلمة \"Dirty\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_65",
    "section_id": "sec-2",
    "word": "Interesting / Fascinating",
    "meaning": "رائع / ساحر ومثير للاهتمام",
    "pronunciation": "/interesting/",
    "example": "I learned the meaning of \"Interesting\".",
    "example_ar": "تعلمت معنى كلمة \"Interesting\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_66",
    "section_id": "sec-2",
    "word": "Bad / Dreadful",
    "meaning": "سيئ / مروع",
    "pronunciation": "/bad/",
    "example": "I learned the meaning of \"Bad\".",
    "example_ar": "تعلمت معنى كلمة \"Bad\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_67",
    "section_id": "sec-2",
    "word": "Pretty / Gorgeous",
    "meaning": "جميل / رائع الجمال",
    "pronunciation": "/pretty/",
    "example": "I learned the meaning of \"Pretty\".",
    "example_ar": "تعلمت معنى كلمة \"Pretty\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_68",
    "section_id": "sec-2",
    "word": "Old / Ancient",
    "meaning": "قديم / أثري وعريق",
    "pronunciation": "/old/",
    "example": "I learned the meaning of \"Old\".",
    "example_ar": "تعلمت معنى كلمة \"Old\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_69",
    "section_id": "sec-2",
    "word": "Thin / Gaunt",
    "meaning": "رفيع / هزيل وشاحب",
    "pronunciation": "/thin/",
    "example": "I learned the meaning of \"Thin\".",
    "example_ar": "تعلمت معنى كلمة \"Thin\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_70",
    "section_id": "sec-2",
    "word": "Tasty / Delicious",
    "meaning": "لذيذ / شهي جداً",
    "pronunciation": "/tasty/",
    "example": "I learned the meaning of \"Tasty\".",
    "example_ar": "تعلمت معنى كلمة \"Tasty\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_71",
    "section_id": "sec-2",
    "word": "Wet / Soaked",
    "meaning": "مبلل / غارق بالماء",
    "pronunciation": "/wet/",
    "example": "I learned the meaning of \"Wet\".",
    "example_ar": "تعلمت معنى كلمة \"Wet\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_72",
    "section_id": "sec-2",
    "word": "Clever / Proficient",
    "meaning": "ماهر / بارع ومتقن",
    "pronunciation": "/clever/",
    "example": "I learned the meaning of \"Clever\".",
    "example_ar": "تعلمت معنى كلمة \"Clever\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_73",
    "section_id": "sec-2",
    "word": "Crowded / Packed",
    "meaning": "مزدحم / مكتظ بالكامل",
    "pronunciation": "/crowded/",
    "example": "I learned the meaning of \"Crowded\".",
    "example_ar": "تعلمت معنى كلمة \"Crowded\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_74",
    "section_id": "sec-2",
    "word": "Dry / Parched",
    "meaning": "جاف / شديد الجفاف",
    "pronunciation": "/dry/",
    "example": "I learned the meaning of \"Dry\".",
    "example_ar": "تعلمت معنى كلمة \"Dry\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_75",
    "section_id": "sec-2",
    "word": "Small / Tiny",
    "meaning": "صغير / متناهي الصغر",
    "pronunciation": "/small/",
    "example": "I learned the meaning of \"Small\".",
    "example_ar": "تعلمت معنى كلمة \"Small\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-2_76",
    "section_id": "sec-2",
    "word": "Big / Huge",
    "meaning": "كبير / ضخم جداً",
    "pronunciation": "/big/",
    "example": "I learned the meaning of \"Big\".",
    "example_ar": "تعلمت معنى كلمة \"Big\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_1",
    "section_id": "sec-3",
    "word": "Nicely",
    "meaning": "بلطف",
    "pronunciation": "/nicely/",
    "example": "I learned the meaning of \"Nicely\".",
    "example_ar": "تعلمت معنى كلمة \"Nicely\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_2",
    "section_id": "sec-3",
    "word": "Well",
    "meaning": "جيداً",
    "pronunciation": "/well/",
    "example": "I learned the meaning of \"Well\".",
    "example_ar": "تعلمت معنى كلمة \"Well\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_3",
    "section_id": "sec-3",
    "word": "Carefully",
    "meaning": "بعناية",
    "pronunciation": "/carefully/",
    "example": "I learned the meaning of \"Carefully\".",
    "example_ar": "تعلمت معنى كلمة \"Carefully\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_4",
    "section_id": "sec-3",
    "word": "Carelessly",
    "meaning": "بإهمال",
    "pronunciation": "/carelessly/",
    "example": "I learned the meaning of \"Carelessly\".",
    "example_ar": "تعلمت معنى كلمة \"Carelessly\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_5",
    "section_id": "sec-3",
    "word": "Easily",
    "meaning": "بسهولة",
    "pronunciation": "/easily/",
    "example": "I learned the meaning of \"Easily\".",
    "example_ar": "تعلمت معنى كلمة \"Easily\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_6",
    "section_id": "sec-3",
    "word": "Quickly",
    "meaning": "بسرعة",
    "pronunciation": "/quickly/",
    "example": "I learned the meaning of \"Quickly\".",
    "example_ar": "تعلمت معنى كلمة \"Quickly\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_7",
    "section_id": "sec-3",
    "word": "Slowly",
    "meaning": "ببطء",
    "pronunciation": "/slowly/",
    "example": "I learned the meaning of \"Slowly\".",
    "example_ar": "تعلمت معنى كلمة \"Slowly\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_8",
    "section_id": "sec-3",
    "word": "Happily",
    "meaning": "بسعادة",
    "pronunciation": "/happily/",
    "example": "I learned the meaning of \"Happily\".",
    "example_ar": "تعلمت معنى كلمة \"Happily\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_9",
    "section_id": "sec-3",
    "word": "Shyly",
    "meaning": "بخجل",
    "pronunciation": "/shyly/",
    "example": "I learned the meaning of \"Shyly\".",
    "example_ar": "تعلمت معنى كلمة \"Shyly\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_10",
    "section_id": "sec-3",
    "word": "Safely",
    "meaning": "بأمان",
    "pronunciation": "/safely/",
    "example": "I learned the meaning of \"Safely\".",
    "example_ar": "تعلمت معنى كلمة \"Safely\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_11",
    "section_id": "sec-3",
    "word": "Kindly",
    "meaning": "بحنية",
    "pronunciation": "/kindly/",
    "example": "I learned the meaning of \"Kindly\".",
    "example_ar": "تعلمت معنى كلمة \"Kindly\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_12",
    "section_id": "sec-3",
    "word": "Hungrily",
    "meaning": "بجوع",
    "pronunciation": "/hungrily/",
    "example": "I learned the meaning of \"Hungrily\".",
    "example_ar": "تعلمت معنى كلمة \"Hungrily\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_13",
    "section_id": "sec-3",
    "word": "Clearly",
    "meaning": "بوضوح",
    "pronunciation": "/clearly/",
    "example": "I learned the meaning of \"Clearly\".",
    "example_ar": "تعلمت معنى كلمة \"Clearly\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_14",
    "section_id": "sec-3",
    "word": "Electronically",
    "meaning": "إلكترونياً",
    "pronunciation": "/electronically/",
    "example": "I learned the meaning of \"Electronically\".",
    "example_ar": "تعلمت معنى كلمة \"Electronically\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_15",
    "section_id": "sec-3",
    "word": "Loudly",
    "meaning": "بصوت عالي",
    "pronunciation": "/loudly/",
    "example": "I learned the meaning of \"Loudly\".",
    "example_ar": "تعلمت معنى كلمة \"Loudly\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_16",
    "section_id": "sec-3",
    "word": "Officially",
    "meaning": "بشكل رسمي",
    "pronunciation": "/officially/",
    "example": "I learned the meaning of \"Officially\".",
    "example_ar": "تعلمت معنى كلمة \"Officially\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_17",
    "section_id": "sec-3",
    "word": "Naturally",
    "meaning": "بشكل طبيعي",
    "pronunciation": "/naturally/",
    "example": "I learned the meaning of \"Naturally\".",
    "example_ar": "تعلمت معنى كلمة \"Naturally\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_18",
    "section_id": "sec-3",
    "word": "Partially",
    "meaning": "بشكل جزئي",
    "pronunciation": "/partially/",
    "example": "I learned the meaning of \"Partially\".",
    "example_ar": "تعلمت معنى كلمة \"Partially\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_19",
    "section_id": "sec-3",
    "word": "Deeply",
    "meaning": "بعمق",
    "pronunciation": "/deeply/",
    "example": "I learned the meaning of \"Deeply\".",
    "example_ar": "تعلمت معنى كلمة \"Deeply\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_20",
    "section_id": "sec-3",
    "word": "Definitely",
    "meaning": "بالتأكيد",
    "pronunciation": "/definitely/",
    "example": "I learned the meaning of \"Definitely\".",
    "example_ar": "تعلمت معنى كلمة \"Definitely\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_21",
    "section_id": "sec-3",
    "word": "Positively",
    "meaning": "بشكل إيجابي",
    "pronunciation": "/positively/",
    "example": "I learned the meaning of \"Positively\".",
    "example_ar": "تعلمت معنى كلمة \"Positively\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_22",
    "section_id": "sec-3",
    "word": "Rarely",
    "meaning": "بشكل نادر",
    "pronunciation": "/rarely/",
    "example": "I learned the meaning of \"Rarely\".",
    "example_ar": "تعلمت معنى كلمة \"Rarely\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_23",
    "section_id": "sec-3",
    "word": "Powerfully",
    "meaning": "بقوة",
    "pronunciation": "/powerfully/",
    "example": "I learned the meaning of \"Powerfully\".",
    "example_ar": "تعلمت معنى كلمة \"Powerfully\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_24",
    "section_id": "sec-3",
    "word": "Hard",
    "meaning": "بصعوبة",
    "pronunciation": "/hard/",
    "example": "I learned the meaning of \"Hard\".",
    "example_ar": "تعلمت معنى كلمة \"Hard\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-3_25",
    "section_id": "sec-3",
    "word": "Daily",
    "meaning": "يومي",
    "pronunciation": "/daily/",
    "example": "I learned the meaning of \"Daily\".",
    "example_ar": "تعلمت معنى كلمة \"Daily\".",
    "part_of_speech": "Adverb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_1",
    "section_id": "sec-4",
    "word": "Father / Dad",
    "meaning": "أب",
    "pronunciation": "/father/",
    "example": "I learned the meaning of \"Father\".",
    "example_ar": "تعلمت معنى كلمة \"Father\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_2",
    "section_id": "sec-4",
    "word": "Mother / Mom",
    "meaning": "أم",
    "pronunciation": "/mother/",
    "example": "I learned the meaning of \"Mother\".",
    "example_ar": "تعلمت معنى كلمة \"Mother\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_3",
    "section_id": "sec-4",
    "word": "Brother",
    "meaning": "أخ",
    "pronunciation": "/brother/",
    "example": "I learned the meaning of \"Brother\".",
    "example_ar": "تعلمت معنى كلمة \"Brother\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_4",
    "section_id": "sec-4",
    "word": "Sister",
    "meaning": "أخت",
    "pronunciation": "/sister/",
    "example": "I learned the meaning of \"Sister\".",
    "example_ar": "تعلمت معنى كلمة \"Sister\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_5",
    "section_id": "sec-4",
    "word": "Son",
    "meaning": "إبن",
    "pronunciation": "/son/",
    "example": "I learned the meaning of \"Son\".",
    "example_ar": "تعلمت معنى كلمة \"Son\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_6",
    "section_id": "sec-4",
    "word": "Daughter",
    "meaning": "إبنة",
    "pronunciation": "/daughter/",
    "example": "I learned the meaning of \"Daughter\".",
    "example_ar": "تعلمت معنى كلمة \"Daughter\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_7",
    "section_id": "sec-4",
    "word": "Grandfather",
    "meaning": "جد",
    "pronunciation": "/grandfather/",
    "example": "I learned the meaning of \"Grandfather\".",
    "example_ar": "تعلمت معنى كلمة \"Grandfather\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_8",
    "section_id": "sec-4",
    "word": "Grandmother",
    "meaning": "جدة",
    "pronunciation": "/grandmother/",
    "example": "I learned the meaning of \"Grandmother\".",
    "example_ar": "تعلمت معنى كلمة \"Grandmother\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_9",
    "section_id": "sec-4",
    "word": "Grandson",
    "meaning": "حفيد",
    "pronunciation": "/grandson/",
    "example": "I learned the meaning of \"Grandson\".",
    "example_ar": "تعلمت معنى كلمة \"Grandson\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_10",
    "section_id": "sec-4",
    "word": "Granddaughter",
    "meaning": "حفيدة",
    "pronunciation": "/granddaughter/",
    "example": "I learned the meaning of \"Granddaughter\".",
    "example_ar": "تعلمت معنى كلمة \"Granddaughter\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_11",
    "section_id": "sec-4",
    "word": "Descendants",
    "meaning": "أحفاد",
    "pronunciation": "/descendants/",
    "example": "I learned the meaning of \"Descendants\".",
    "example_ar": "تعلمت معنى كلمة \"Descendants\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_12",
    "section_id": "sec-4",
    "word": "Uncle",
    "meaning": "عم / خال",
    "pronunciation": "/uncle/",
    "example": "I learned the meaning of \"Uncle\".",
    "example_ar": "تعلمت معنى كلمة \"Uncle\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_13",
    "section_id": "sec-4",
    "word": "Aunt",
    "meaning": "عمة / خالة",
    "pronunciation": "/aunt/",
    "example": "I learned the meaning of \"Aunt\".",
    "example_ar": "تعلمت معنى كلمة \"Aunt\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_14",
    "section_id": "sec-4",
    "word": "Paternal Uncle",
    "meaning": "عم",
    "pronunciation": "/paternal uncle/",
    "example": "I learned the meaning of \"Paternal Uncle\".",
    "example_ar": "تعلمت معنى كلمة \"Paternal Uncle\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_15",
    "section_id": "sec-4",
    "word": "Paternal Aunt",
    "meaning": "عمة",
    "pronunciation": "/paternal aunt/",
    "example": "I learned the meaning of \"Paternal Aunt\".",
    "example_ar": "تعلمت معنى كلمة \"Paternal Aunt\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_16",
    "section_id": "sec-4",
    "word": "Maternal Uncle",
    "meaning": "خال",
    "pronunciation": "/maternal uncle/",
    "example": "I learned the meaning of \"Maternal Uncle\".",
    "example_ar": "تعلمت معنى كلمة \"Maternal Uncle\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_17",
    "section_id": "sec-4",
    "word": "Maternal Aunt",
    "meaning": "خالة",
    "pronunciation": "/maternal aunt/",
    "example": "I learned the meaning of \"Maternal Aunt\".",
    "example_ar": "تعلمت معنى كلمة \"Maternal Aunt\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_18",
    "section_id": "sec-4",
    "word": "Cousin",
    "meaning": "إبن / إبنة (العم / الخال)",
    "pronunciation": "/cousin/",
    "example": "I learned the meaning of \"Cousin\".",
    "example_ar": "تعلمت معنى كلمة \"Cousin\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_19",
    "section_id": "sec-4",
    "word": "Husband",
    "meaning": "زوج",
    "pronunciation": "/husband/",
    "example": "I learned the meaning of \"Husband\".",
    "example_ar": "تعلمت معنى كلمة \"Husband\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_20",
    "section_id": "sec-4",
    "word": "Wife",
    "meaning": "زوجة",
    "pronunciation": "/wife/",
    "example": "I learned the meaning of \"Wife\".",
    "example_ar": "تعلمت معنى كلمة \"Wife\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_21",
    "section_id": "sec-4",
    "word": "Brother-in-law",
    "meaning": "جوز أختي",
    "pronunciation": "/brother-in-law/",
    "example": "I learned the meaning of \"Brother-in-law\".",
    "example_ar": "تعلمت معنى كلمة \"Brother-in-law\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_22",
    "section_id": "sec-4",
    "word": "Step-mom",
    "meaning": "مرات الأب",
    "pronunciation": "/step-mom/",
    "example": "I learned the meaning of \"Step-mom\".",
    "example_ar": "تعلمت معنى كلمة \"Step-mom\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_23",
    "section_id": "sec-4",
    "word": "Step-dad",
    "meaning": "جوز الأم",
    "pronunciation": "/step-dad/",
    "example": "I learned the meaning of \"Step-dad\".",
    "example_ar": "تعلمت معنى كلمة \"Step-dad\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_24",
    "section_id": "sec-4",
    "word": "Step-sister",
    "meaning": "أخت غير شقيقة",
    "pronunciation": "/step-sister/",
    "example": "I learned the meaning of \"Step-sister\".",
    "example_ar": "تعلمت معنى كلمة \"Step-sister\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_25",
    "section_id": "sec-4",
    "word": "Step-brother",
    "meaning": "أخ غير شقيق",
    "pronunciation": "/step-brother/",
    "example": "I learned the meaning of \"Step-brother\".",
    "example_ar": "تعلمت معنى كلمة \"Step-brother\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_26",
    "section_id": "sec-4",
    "word": "Single",
    "meaning": "سنجل",
    "pronunciation": "/single/",
    "example": "I learned the meaning of \"Single\".",
    "example_ar": "تعلمت معنى كلمة \"Single\".",
    "part_of_speech": "Noun / Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_27",
    "section_id": "sec-4",
    "word": "Married",
    "meaning": "متزوج",
    "pronunciation": "/married/",
    "example": "I learned the meaning of \"Married\".",
    "example_ar": "تعلمت معنى كلمة \"Married\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_28",
    "section_id": "sec-4",
    "word": "Bachelor",
    "meaning": "أعزب",
    "pronunciation": "/bachelor/",
    "example": "I learned the meaning of \"Bachelor\".",
    "example_ar": "تعلمت معنى كلمة \"Bachelor\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_29",
    "section_id": "sec-4",
    "word": "Widow",
    "meaning": "أرملة",
    "pronunciation": "/widow/",
    "example": "I learned the meaning of \"Widow\".",
    "example_ar": "تعلمت معنى كلمة \"Widow\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_30",
    "section_id": "sec-4",
    "word": "Widower",
    "meaning": "أرمل",
    "pronunciation": "/widower/",
    "example": "I learned the meaning of \"Widower\".",
    "example_ar": "تعلمت معنى كلمة \"Widower\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_31",
    "section_id": "sec-4",
    "word": "Divorced",
    "meaning": "مطلق / مطلقة",
    "pronunciation": "/divorced/",
    "example": "I learned the meaning of \"Divorced\".",
    "example_ar": "تعلمت معنى كلمة \"Divorced\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_32",
    "section_id": "sec-4",
    "word": "Fiancé",
    "meaning": "خطيب",
    "pronunciation": "/fiancé/",
    "example": "I learned the meaning of \"Fiancé\".",
    "example_ar": "تعلمت معنى كلمة \"Fiancé\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_33",
    "section_id": "sec-4",
    "word": "Fiancée",
    "meaning": "خطيبة",
    "pronunciation": "/fiancée/",
    "example": "I learned the meaning of \"Fiancée\".",
    "example_ar": "تعلمت معنى كلمة \"Fiancée\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_34",
    "section_id": "sec-4",
    "word": "Engaged",
    "meaning": "خاطب / مخطوبة",
    "pronunciation": "/engaged/",
    "example": "I learned the meaning of \"Engaged\".",
    "example_ar": "تعلمت معنى كلمة \"Engaged\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_35",
    "section_id": "sec-4",
    "word": "Marriage Registrar",
    "meaning": "مأذون",
    "pronunciation": "/marriage registrar/",
    "example": "I learned the meaning of \"Marriage Registrar\".",
    "example_ar": "تعلمت معنى كلمة \"Marriage Registrar\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_36",
    "section_id": "sec-4",
    "word": "Pregnant",
    "meaning": "حامل",
    "pronunciation": "/pregnant/",
    "example": "I learned the meaning of \"Pregnant\".",
    "example_ar": "تعلمت معنى كلمة \"Pregnant\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_37",
    "section_id": "sec-4",
    "word": "Male",
    "meaning": "ذكر",
    "pronunciation": "/male/",
    "example": "I learned the meaning of \"Male\".",
    "example_ar": "تعلمت معنى كلمة \"Male\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_38",
    "section_id": "sec-4",
    "word": "Female",
    "meaning": "أنثى",
    "pronunciation": "/female/",
    "example": "I learned the meaning of \"Female\".",
    "example_ar": "تعلمت معنى كلمة \"Female\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_39",
    "section_id": "sec-4",
    "word": "Couple",
    "meaning": "زوجين",
    "pronunciation": "/couple/",
    "example": "I learned the meaning of \"Couple\".",
    "example_ar": "تعلمت معنى كلمة \"Couple\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_40",
    "section_id": "sec-4",
    "word": "Baby",
    "meaning": "طفل رضيع",
    "pronunciation": "/baby/",
    "example": "I learned the meaning of \"Baby\".",
    "example_ar": "تعلمت معنى كلمة \"Baby\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_41",
    "section_id": "sec-4",
    "word": "Toddler",
    "meaning": "طفل بيزحف",
    "pronunciation": "/toddler/",
    "example": "I learned the meaning of \"Toddler\".",
    "example_ar": "تعلمت معنى كلمة \"Toddler\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_42",
    "section_id": "sec-4",
    "word": "Child",
    "meaning": "طفل",
    "pronunciation": "/child/",
    "example": "I learned the meaning of \"Child\".",
    "example_ar": "تعلمت معنى كلمة \"Child\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_43",
    "section_id": "sec-4",
    "word": "Kid",
    "meaning": "طفل أكبر",
    "pronunciation": "/kid/",
    "example": "I learned the meaning of \"Kid\".",
    "example_ar": "تعلمت معنى كلمة \"Kid\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_44",
    "section_id": "sec-4",
    "word": "Teenager",
    "meaning": "مراهق",
    "pronunciation": "/teenager/",
    "example": "I learned the meaning of \"Teenager\".",
    "example_ar": "تعلمت معنى كلمة \"Teenager\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-4_45",
    "section_id": "sec-4",
    "word": "Siblings",
    "meaning": "إخوة",
    "pronunciation": "/siblings/",
    "example": "I learned the meaning of \"Siblings\".",
    "example_ar": "تعلمت معنى كلمة \"Siblings\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_1",
    "section_id": "sec-5",
    "word": "Marriage",
    "meaning": "الجواز",
    "pronunciation": "/marriage/",
    "example": "I learned the meaning of \"Marriage\".",
    "example_ar": "تعلمت معنى كلمة \"Marriage\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_2",
    "section_id": "sec-5",
    "word": "Wedding",
    "meaning": "حفل الزفاف",
    "pronunciation": "/wedding/",
    "example": "I learned the meaning of \"Wedding\".",
    "example_ar": "تعلمت معنى كلمة \"Wedding\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_3",
    "section_id": "sec-5",
    "word": "Wedding Hall",
    "meaning": "قاعة الزفاف",
    "pronunciation": "/wedding hall/",
    "example": "I learned the meaning of \"Wedding Hall\".",
    "example_ar": "تعلمت معنى كلمة \"Wedding Hall\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_4",
    "section_id": "sec-5",
    "word": "Party",
    "meaning": "حفلة",
    "pronunciation": "/party/",
    "example": "I learned the meaning of \"Party\".",
    "example_ar": "تعلمت معنى كلمة \"Party\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_5",
    "section_id": "sec-5",
    "word": "Bride",
    "meaning": "العروسة",
    "pronunciation": "/bride/",
    "example": "I learned the meaning of \"Bride\".",
    "example_ar": "تعلمت معنى كلمة \"Bride\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_6",
    "section_id": "sec-5",
    "word": "Groom",
    "meaning": "العريس",
    "pronunciation": "/groom/",
    "example": "I learned the meaning of \"Groom\".",
    "example_ar": "تعلمت معنى كلمة \"Groom\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_7",
    "section_id": "sec-5",
    "word": "Couple",
    "meaning": "العرسان",
    "pronunciation": "/couple/",
    "example": "I learned the meaning of \"Couple\".",
    "example_ar": "تعلمت معنى كلمة \"Couple\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_8",
    "section_id": "sec-5",
    "word": "Marry",
    "meaning": "يتزوج",
    "pronunciation": "/marry/",
    "example": "I learned the meaning of \"Marry\".",
    "example_ar": "تعلمت معنى كلمة \"Marry\".",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_9",
    "section_id": "sec-5",
    "word": "Spouse",
    "meaning": "زوج - زوجة",
    "pronunciation": "/spouse/",
    "example": "I learned the meaning of \"Spouse\".",
    "example_ar": "تعلمت معنى كلمة \"Spouse\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_10",
    "section_id": "sec-5",
    "word": "Ring",
    "meaning": "خاتم",
    "pronunciation": "/ring/",
    "example": "I learned the meaning of \"Ring\".",
    "example_ar": "تعلمت معنى كلمة \"Ring\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_11",
    "section_id": "sec-5",
    "word": "Invitation",
    "meaning": "دعوة",
    "pronunciation": "/invitation/",
    "example": "I learned the meaning of \"Invitation\".",
    "example_ar": "تعلمت معنى كلمة \"Invitation\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_12",
    "section_id": "sec-5",
    "word": "Marriage Act",
    "meaning": "عقد الجواز",
    "pronunciation": "/marriage act/",
    "example": "I learned the meaning of \"Marriage Act\".",
    "example_ar": "تعلمت معنى كلمة \"Marriage Act\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_13",
    "section_id": "sec-5",
    "word": "Dowry",
    "meaning": "مهر",
    "pronunciation": "/dowry/",
    "example": "I learned the meaning of \"Dowry\".",
    "example_ar": "تعلمت معنى كلمة \"Dowry\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_14",
    "section_id": "sec-5",
    "word": "Husband",
    "meaning": "زوج",
    "pronunciation": "/husband/",
    "example": "I learned the meaning of \"Husband\".",
    "example_ar": "تعلمت معنى كلمة \"Husband\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_15",
    "section_id": "sec-5",
    "word": "Wife",
    "meaning": "زوجة",
    "pronunciation": "/wife/",
    "example": "I learned the meaning of \"Wife\".",
    "example_ar": "تعلمت معنى كلمة \"Wife\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_16",
    "section_id": "sec-5",
    "word": "Polygamy",
    "meaning": "تعدد الزوجات",
    "pronunciation": "/polygamy/",
    "example": "I learned the meaning of \"Polygamy\".",
    "example_ar": "تعلمت معنى كلمة \"Polygamy\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_17",
    "section_id": "sec-5",
    "word": "Fiancé",
    "meaning": "خطيب",
    "pronunciation": "/fiancé/",
    "example": "I learned the meaning of \"Fiancé\".",
    "example_ar": "تعلمت معنى كلمة \"Fiancé\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_18",
    "section_id": "sec-5",
    "word": "Fiancée",
    "meaning": "خطيبة",
    "pronunciation": "/fiancée/",
    "example": "I learned the meaning of \"Fiancée\".",
    "example_ar": "تعلمت معنى كلمة \"Fiancée\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_19",
    "section_id": "sec-5",
    "word": "Single",
    "meaning": "أعزب",
    "pronunciation": "/single/",
    "example": "I learned the meaning of \"Single\".",
    "example_ar": "تعلمت معنى كلمة \"Single\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_20",
    "section_id": "sec-5",
    "word": "Divorce",
    "meaning": "طلاق",
    "pronunciation": "/divorce/",
    "example": "I learned the meaning of \"Divorce\".",
    "example_ar": "تعلمت معنى كلمة \"Divorce\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_21",
    "section_id": "sec-5",
    "word": "Divorced",
    "meaning": "مطلق - مطلقة",
    "pronunciation": "/divorced/",
    "example": "I learned the meaning of \"Divorced\".",
    "example_ar": "تعلمت معنى كلمة \"Divorced\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_22",
    "section_id": "sec-5",
    "word": "Separated",
    "meaning": "منفصل",
    "pronunciation": "/separated/",
    "example": "I learned the meaning of \"Separated\".",
    "example_ar": "تعلمت معنى كلمة \"Separated\".",
    "part_of_speech": "Adjective",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_23",
    "section_id": "sec-5",
    "word": "Widow",
    "meaning": "أرملة",
    "pronunciation": "/widow/",
    "example": "I learned the meaning of \"Widow\".",
    "example_ar": "تعلمت معنى كلمة \"Widow\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_24",
    "section_id": "sec-5",
    "word": "Widower",
    "meaning": "أرمل",
    "pronunciation": "/widower/",
    "example": "I learned the meaning of \"Widower\".",
    "example_ar": "تعلمت معنى كلمة \"Widower\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-5_25",
    "section_id": "sec-5",
    "word": "Engagement",
    "meaning": "خطوبة",
    "pronunciation": "/engagement/",
    "example": "I learned the meaning of \"Engagement\".",
    "example_ar": "تعلمت معنى كلمة \"Engagement\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_1",
    "section_id": "sec-6",
    "word": "Face",
    "meaning": "وجه",
    "pronunciation": "/face/",
    "example": "I learned the meaning of \"Face\".",
    "example_ar": "تعلمت معنى كلمة \"Face\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_2",
    "section_id": "sec-6",
    "word": "Head",
    "meaning": "رأس",
    "pronunciation": "/head/",
    "example": "I learned the meaning of \"Head\".",
    "example_ar": "تعلمت معنى كلمة \"Head\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_3",
    "section_id": "sec-6",
    "word": "Arm",
    "meaning": "ذراع",
    "pronunciation": "/arm/",
    "example": "I learned the meaning of \"Arm\".",
    "example_ar": "تعلمت معنى كلمة \"Arm\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_4",
    "section_id": "sec-6",
    "word": "Neck",
    "meaning": "رقبة",
    "pronunciation": "/neck/",
    "example": "I learned the meaning of \"Neck\".",
    "example_ar": "تعلمت معنى كلمة \"Neck\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_5",
    "section_id": "sec-6",
    "word": "Shoulder",
    "meaning": "كتف",
    "pronunciation": "/shoulder/",
    "example": "I learned the meaning of \"Shoulder\".",
    "example_ar": "تعلمت معنى كلمة \"Shoulder\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_6",
    "section_id": "sec-6",
    "word": "Chest",
    "meaning": "صدر",
    "pronunciation": "/chest/",
    "example": "I learned the meaning of \"Chest\".",
    "example_ar": "تعلمت معنى كلمة \"Chest\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_7",
    "section_id": "sec-6",
    "word": "Forearm",
    "meaning": "الساعد",
    "pronunciation": "/forearm/",
    "example": "I learned the meaning of \"Forearm\".",
    "example_ar": "تعلمت معنى كلمة \"Forearm\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_8",
    "section_id": "sec-6",
    "word": "Elbow",
    "meaning": "كوع",
    "pronunciation": "/elbow/",
    "example": "I learned the meaning of \"Elbow\".",
    "example_ar": "تعلمت معنى كلمة \"Elbow\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_9",
    "section_id": "sec-6",
    "word": "Abdomen",
    "meaning": "بطن",
    "pronunciation": "/abdomen/",
    "example": "I learned the meaning of \"Abdomen\".",
    "example_ar": "تعلمت معنى كلمة \"Abdomen\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_10",
    "section_id": "sec-6",
    "word": "Waist",
    "meaning": "وسط",
    "pronunciation": "/waist/",
    "example": "I learned the meaning of \"Waist\".",
    "example_ar": "تعلمت معنى كلمة \"Waist\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_11",
    "section_id": "sec-6",
    "word": "Foot",
    "meaning": "قدم",
    "pronunciation": "/foot/",
    "example": "I learned the meaning of \"Foot\".",
    "example_ar": "تعلمت معنى كلمة \"Foot\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_12",
    "section_id": "sec-6",
    "word": "Thigh",
    "meaning": "فخذ",
    "pronunciation": "/thigh/",
    "example": "I learned the meaning of \"Thigh\".",
    "example_ar": "تعلمت معنى كلمة \"Thigh\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_13",
    "section_id": "sec-6",
    "word": "Leg",
    "meaning": "ساق",
    "pronunciation": "/leg/",
    "example": "I learned the meaning of \"Leg\".",
    "example_ar": "تعلمت معنى كلمة \"Leg\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_14",
    "section_id": "sec-6",
    "word": "Knee",
    "meaning": "ركبة",
    "pronunciation": "/knee/",
    "example": "I learned the meaning of \"Knee\".",
    "example_ar": "تعلمت معنى كلمة \"Knee\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_15",
    "section_id": "sec-6",
    "word": "Ankle",
    "meaning": "كعب",
    "pronunciation": "/ankle/",
    "example": "I learned the meaning of \"Ankle\".",
    "example_ar": "تعلمت معنى كلمة \"Ankle\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_16",
    "section_id": "sec-6",
    "word": "Heart",
    "meaning": "قلب",
    "pronunciation": "/heart/",
    "example": "I learned the meaning of \"Heart\".",
    "example_ar": "تعلمت معنى كلمة \"Heart\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_17",
    "section_id": "sec-6",
    "word": "Lung",
    "meaning": "رئة",
    "pronunciation": "/lung/",
    "example": "I learned the meaning of \"Lung\".",
    "example_ar": "تعلمت معنى كلمة \"Lung\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_18",
    "section_id": "sec-6",
    "word": "Stomach",
    "meaning": "معدة",
    "pronunciation": "/stomach/",
    "example": "I learned the meaning of \"Stomach\".",
    "example_ar": "تعلمت معنى كلمة \"Stomach\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_19",
    "section_id": "sec-6",
    "word": "Kidney",
    "meaning": "كلية",
    "pronunciation": "/kidney/",
    "example": "I learned the meaning of \"Kidney\".",
    "example_ar": "تعلمت معنى كلمة \"Kidney\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_20",
    "section_id": "sec-6",
    "word": "Liver",
    "meaning": "كبد",
    "pronunciation": "/liver/",
    "example": "I learned the meaning of \"Liver\".",
    "example_ar": "تعلمت معنى كلمة \"Liver\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_21",
    "section_id": "sec-6",
    "word": "Pancreas",
    "meaning": "بنكرياس",
    "pronunciation": "/pancreas/",
    "example": "I learned the meaning of \"Pancreas\".",
    "example_ar": "تعلمت معنى كلمة \"Pancreas\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_22",
    "section_id": "sec-6",
    "word": "Large Intestine",
    "meaning": "أمعاء غليظة",
    "pronunciation": "/large intestine/",
    "example": "I learned the meaning of \"Large Intestine\".",
    "example_ar": "تعلمت معنى كلمة \"Large Intestine\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_23",
    "section_id": "sec-6",
    "word": "Small Intestine",
    "meaning": "أمعاء دقيقة",
    "pronunciation": "/small intestine/",
    "example": "I learned the meaning of \"Small Intestine\".",
    "example_ar": "تعلمت معنى كلمة \"Small Intestine\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_24",
    "section_id": "sec-6",
    "word": "Arteries",
    "meaning": "شرايين",
    "pronunciation": "/arteries/",
    "example": "I learned the meaning of \"Arteries\".",
    "example_ar": "تعلمت معنى كلمة \"Arteries\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_25",
    "section_id": "sec-6",
    "word": "Veins",
    "meaning": "أوردة",
    "pronunciation": "/veins/",
    "example": "I learned the meaning of \"Veins\".",
    "example_ar": "تعلمت معنى كلمة \"Veins\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_26",
    "section_id": "sec-6",
    "word": "Skull",
    "meaning": "جمجمة",
    "pronunciation": "/skull/",
    "example": "I learned the meaning of \"Skull\".",
    "example_ar": "تعلمت معنى كلمة \"Skull\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_27",
    "section_id": "sec-6",
    "word": "Rib Cage",
    "meaning": "قفص صدري",
    "pronunciation": "/rib cage/",
    "example": "I learned the meaning of \"Rib Cage\".",
    "example_ar": "تعلمت معنى كلمة \"Rib Cage\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_28",
    "section_id": "sec-6",
    "word": "Backbone",
    "meaning": "عمود فقري",
    "pronunciation": "/backbone/",
    "example": "I learned the meaning of \"Backbone\".",
    "example_ar": "تعلمت معنى كلمة \"Backbone\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_29",
    "section_id": "sec-6",
    "word": "Ribs",
    "meaning": "ضلوع",
    "pronunciation": "/ribs/",
    "example": "I learned the meaning of \"Ribs\".",
    "example_ar": "تعلمت معنى كلمة \"Ribs\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_30",
    "section_id": "sec-6",
    "word": "Spinal Cord",
    "meaning": "نخاع شوكي",
    "pronunciation": "/spinal cord/",
    "example": "I learned the meaning of \"Spinal Cord\".",
    "example_ar": "تعلمت معنى كلمة \"Spinal Cord\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_31",
    "section_id": "sec-6",
    "word": "Nerves",
    "meaning": "أعصاب",
    "pronunciation": "/nerves/",
    "example": "I learned the meaning of \"Nerves\".",
    "example_ar": "تعلمت معنى كلمة \"Nerves\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_32",
    "section_id": "sec-6",
    "word": "Blood Vessels",
    "meaning": "أوعية دموية",
    "pronunciation": "/blood vessels/",
    "example": "I learned the meaning of \"Blood Vessels\".",
    "example_ar": "تعلمت معنى كلمة \"Blood Vessels\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_33",
    "section_id": "sec-6",
    "word": "Spleen",
    "meaning": "طحال",
    "pronunciation": "/spleen/",
    "example": "I learned the meaning of \"Spleen\".",
    "example_ar": "تعلمت معنى كلمة \"Spleen\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_34",
    "section_id": "sec-6",
    "word": "Bladder",
    "meaning": "مثانة",
    "pronunciation": "/bladder/",
    "example": "I learned the meaning of \"Bladder\".",
    "example_ar": "تعلمت معنى كلمة \"Bladder\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-6_35",
    "section_id": "sec-6",
    "word": "Glands",
    "meaning": "غدد",
    "pronunciation": "/glands/",
    "example": "I learned the meaning of \"Glands\".",
    "example_ar": "تعلمت معنى كلمة \"Glands\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_1",
    "section_id": "sec-7",
    "word": "Face",
    "meaning": "وجه",
    "pronunciation": "/face/",
    "example": "I learned the meaning of \"Face\".",
    "example_ar": "تعلمت معنى كلمة \"Face\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_2",
    "section_id": "sec-7",
    "word": "Eyebrows",
    "meaning": "حواجب",
    "pronunciation": "/eyebrows/",
    "example": "I learned the meaning of \"Eyebrows\".",
    "example_ar": "تعلمت معنى كلمة \"Eyebrows\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_3",
    "section_id": "sec-7",
    "word": "Hair",
    "meaning": "شعر",
    "pronunciation": "/hair/",
    "example": "I learned the meaning of \"Hair\".",
    "example_ar": "تعلمت معنى كلمة \"Hair\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_4",
    "section_id": "sec-7",
    "word": "Eyelashes",
    "meaning": "رموش",
    "pronunciation": "/eyelashes/",
    "example": "I learned the meaning of \"Eyelashes\".",
    "example_ar": "تعلمت معنى كلمة \"Eyelashes\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_5",
    "section_id": "sec-7",
    "word": "Head",
    "meaning": "رأس",
    "pronunciation": "/head/",
    "example": "I learned the meaning of \"Head\".",
    "example_ar": "تعلمت معنى كلمة \"Head\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_6",
    "section_id": "sec-7",
    "word": "Eyelid",
    "meaning": "جفن العين",
    "pronunciation": "/eyelid/",
    "example": "I learned the meaning of \"Eyelid\".",
    "example_ar": "تعلمت معنى كلمة \"Eyelid\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_7",
    "section_id": "sec-7",
    "word": "Forehead",
    "meaning": "جبهة",
    "pronunciation": "/forehead/",
    "example": "I learned the meaning of \"Forehead\".",
    "example_ar": "تعلمت معنى كلمة \"Forehead\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_8",
    "section_id": "sec-7",
    "word": "Eye",
    "meaning": "عين",
    "pronunciation": "/eye/",
    "example": "I learned the meaning of \"Eye\".",
    "example_ar": "تعلمت معنى كلمة \"Eye\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_9",
    "section_id": "sec-7",
    "word": "Nose",
    "meaning": "أنف",
    "pronunciation": "/nose/",
    "example": "I learned the meaning of \"Nose\".",
    "example_ar": "تعلمت معنى كلمة \"Nose\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_10",
    "section_id": "sec-7",
    "word": "Nostril",
    "meaning": "فتحة الأنف",
    "pronunciation": "/nostril/",
    "example": "I learned the meaning of \"Nostril\".",
    "example_ar": "تعلمت معنى كلمة \"Nostril\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_11",
    "section_id": "sec-7",
    "word": "Cheek",
    "meaning": "خد",
    "pronunciation": "/cheek/",
    "example": "I learned the meaning of \"Cheek\".",
    "example_ar": "تعلمت معنى كلمة \"Cheek\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_12",
    "section_id": "sec-7",
    "word": "Ear",
    "meaning": "أذن",
    "pronunciation": "/ear/",
    "example": "I learned the meaning of \"Ear\".",
    "example_ar": "تعلمت معنى كلمة \"Ear\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_13",
    "section_id": "sec-7",
    "word": "Lobe",
    "meaning": "شحمة الأذن",
    "pronunciation": "/lobe/",
    "example": "I learned the meaning of \"Lobe\".",
    "example_ar": "تعلمت معنى كلمة \"Lobe\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_14",
    "section_id": "sec-7",
    "word": "Tooth",
    "meaning": "سنة",
    "pronunciation": "/tooth/",
    "example": "I learned the meaning of \"Tooth\".",
    "example_ar": "تعلمت معنى كلمة \"Tooth\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_15",
    "section_id": "sec-7",
    "word": "Teeth",
    "meaning": "أسنان",
    "pronunciation": "/teeth/",
    "example": "I learned the meaning of \"Teeth\".",
    "example_ar": "تعلمت معنى كلمة \"Teeth\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_16",
    "section_id": "sec-7",
    "word": "Beard",
    "meaning": "لحية",
    "pronunciation": "/beard/",
    "example": "I learned the meaning of \"Beard\".",
    "example_ar": "تعلمت معنى كلمة \"Beard\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_17",
    "section_id": "sec-7",
    "word": "Mouth",
    "meaning": "فم",
    "pronunciation": "/mouth/",
    "example": "I learned the meaning of \"Mouth\".",
    "example_ar": "تعلمت معنى كلمة \"Mouth\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_18",
    "section_id": "sec-7",
    "word": "Lips",
    "meaning": "شفايف",
    "pronunciation": "/lips/",
    "example": "I learned the meaning of \"Lips\".",
    "example_ar": "تعلمت معنى كلمة \"Lips\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_19",
    "section_id": "sec-7",
    "word": "Tongue",
    "meaning": "لسان",
    "pronunciation": "/tongue/",
    "example": "I learned the meaning of \"Tongue\".",
    "example_ar": "تعلمت معنى كلمة \"Tongue\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_20",
    "section_id": "sec-7",
    "word": "Mustache",
    "meaning": "شنب",
    "pronunciation": "/mustache/",
    "example": "I learned the meaning of \"Mustache\".",
    "example_ar": "تعلمت معنى كلمة \"Mustache\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-7_21",
    "section_id": "sec-7",
    "word": "Chin",
    "meaning": "ذقن",
    "pronunciation": "/chin/",
    "example": "I learned the meaning of \"Chin\".",
    "example_ar": "تعلمت معنى كلمة \"Chin\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-8_1",
    "section_id": "sec-8",
    "word": "Hand",
    "meaning": "يد",
    "pronunciation": "/hand/",
    "example": "I learned the meaning of \"Hand\".",
    "example_ar": "تعلمت معنى كلمة \"Hand\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-8_2",
    "section_id": "sec-8",
    "word": "Finger",
    "meaning": "إصبع",
    "pronunciation": "/finger/",
    "example": "I learned the meaning of \"Finger\".",
    "example_ar": "تعلمت معنى كلمة \"Finger\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-8_3",
    "section_id": "sec-8",
    "word": "Middle",
    "meaning": "الوسطى",
    "pronunciation": "/middle/",
    "example": "I learned the meaning of \"Middle\".",
    "example_ar": "تعلمت معنى كلمة \"Middle\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-8_4",
    "section_id": "sec-8",
    "word": "Ring",
    "meaning": "البنصر",
    "pronunciation": "/ring/",
    "example": "I learned the meaning of \"Ring\".",
    "example_ar": "تعلمت معنى كلمة \"Ring\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-8_5",
    "section_id": "sec-8",
    "word": "Index",
    "meaning": "السبابة",
    "pronunciation": "/index/",
    "example": "I learned the meaning of \"Index\".",
    "example_ar": "تعلمت معنى كلمة \"Index\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-8_6",
    "section_id": "sec-8",
    "word": "Thumb",
    "meaning": "الإبهام",
    "pronunciation": "/thumb/",
    "example": "I learned the meaning of \"Thumb\".",
    "example_ar": "تعلمت معنى كلمة \"Thumb\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-8_7",
    "section_id": "sec-8",
    "word": "Pinkie",
    "meaning": "الخنصر",
    "pronunciation": "/pinkie/",
    "example": "I learned the meaning of \"Pinkie\".",
    "example_ar": "تعلمت معنى كلمة \"Pinkie\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-8_8",
    "section_id": "sec-8",
    "word": "Knuckle",
    "meaning": "مفصل اليد",
    "pronunciation": "/knuckle/",
    "example": "I learned the meaning of \"Knuckle\".",
    "example_ar": "تعلمت معنى كلمة \"Knuckle\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-8_9",
    "section_id": "sec-8",
    "word": "Palm",
    "meaning": "كف اليد",
    "pronunciation": "/palm/",
    "example": "I learned the meaning of \"Palm\".",
    "example_ar": "تعلمت معنى كلمة \"Palm\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-8_10",
    "section_id": "sec-8",
    "word": "Wrist",
    "meaning": "رسغ اليد",
    "pronunciation": "/wrist/",
    "example": "I learned the meaning of \"Wrist\".",
    "example_ar": "تعلمت معنى كلمة \"Wrist\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-8_11",
    "section_id": "sec-8",
    "word": "Fist",
    "meaning": "قبضة اليد",
    "pronunciation": "/fist/",
    "example": "I learned the meaning of \"Fist\".",
    "example_ar": "تعلمت معنى كلمة \"Fist\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_1",
    "section_id": "sec-9",
    "word": "Acne",
    "meaning": "حب الشباب",
    "pronunciation": "/acne/",
    "example": "I learned the meaning of \"Acne\".",
    "example_ar": "تعلمت معنى كلمة \"Acne\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_2",
    "section_id": "sec-9",
    "word": "Cholecystitis",
    "meaning": "التهاب المرارة",
    "pronunciation": "/cholecystitis/",
    "example": "I learned the meaning of \"Cholecystitis\".",
    "example_ar": "تعلمت معنى كلمة \"Cholecystitis\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_3",
    "section_id": "sec-9",
    "word": "Leukemia",
    "meaning": "سرطان الدم",
    "pronunciation": "/leukemia/",
    "example": "I learned the meaning of \"Leukemia\".",
    "example_ar": "تعلمت معنى كلمة \"Leukemia\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_4",
    "section_id": "sec-9",
    "word": "Pancreatitis",
    "meaning": "التهاب البنكرياس",
    "pronunciation": "/pancreatitis/",
    "example": "I learned the meaning of \"Pancreatitis\".",
    "example_ar": "تعلمت معنى كلمة \"Pancreatitis\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_5",
    "section_id": "sec-9",
    "word": "Liver Diseases",
    "meaning": "أمراض الكبد",
    "pronunciation": "/liver diseases/",
    "example": "I learned the meaning of \"Liver Diseases\".",
    "example_ar": "تعلمت معنى كلمة \"Liver Diseases\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_6",
    "section_id": "sec-9",
    "word": "Liver Failure",
    "meaning": "فشل كبدي",
    "pronunciation": "/liver failure/",
    "example": "I learned the meaning of \"Liver Failure\".",
    "example_ar": "تعلمت معنى كلمة \"Liver Failure\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_7",
    "section_id": "sec-9",
    "word": "Liver Cancer",
    "meaning": "سرطان الكبد",
    "pronunciation": "/liver cancer/",
    "example": "I learned the meaning of \"Liver Cancer\".",
    "example_ar": "تعلمت معنى كلمة \"Liver Cancer\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_8",
    "section_id": "sec-9",
    "word": "Allergy",
    "meaning": "حساسية",
    "pronunciation": "/allergy/",
    "example": "I learned the meaning of \"Allergy\".",
    "example_ar": "تعلمت معنى كلمة \"Allergy\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_9",
    "section_id": "sec-9",
    "word": "Anxiety Disorder",
    "meaning": "اضطرابات القلق",
    "pronunciation": "/anxiety disorder/",
    "example": "I learned the meaning of \"Anxiety Disorder\".",
    "example_ar": "تعلمت معنى كلمة \"Anxiety Disorder\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_10",
    "section_id": "sec-9",
    "word": "Appendicitis",
    "meaning": "التهاب الزائدة",
    "pronunciation": "/appendicitis/",
    "example": "I learned the meaning of \"Appendicitis\".",
    "example_ar": "تعلمت معنى كلمة \"Appendicitis\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_11",
    "section_id": "sec-9",
    "word": "Arthritis",
    "meaning": "التهاب المفاصل",
    "pronunciation": "/arthritis/",
    "example": "I learned the meaning of \"Arthritis\".",
    "example_ar": "تعلمت معنى كلمة \"Arthritis\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_12",
    "section_id": "sec-9",
    "word": "Asthma",
    "meaning": "الربو",
    "pronunciation": "/asthma/",
    "example": "I learned the meaning of \"Asthma\".",
    "example_ar": "تعلمت معنى كلمة \"Asthma\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_13",
    "section_id": "sec-9",
    "word": "Bone Cancer",
    "meaning": "سرطان العظام",
    "pronunciation": "/bone cancer/",
    "example": "I learned the meaning of \"Bone Cancer\".",
    "example_ar": "تعلمت معنى كلمة \"Bone Cancer\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_14",
    "section_id": "sec-9",
    "word": "Brain Tumor",
    "meaning": "ورم بالمخ",
    "pronunciation": "/brain tumor/",
    "example": "I learned the meaning of \"Brain Tumor\".",
    "example_ar": "تعلمت معنى كلمة \"Brain Tumor\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_15",
    "section_id": "sec-9",
    "word": "Colon Cancer",
    "meaning": "سرطان القولون",
    "pronunciation": "/colon cancer/",
    "example": "I learned the meaning of \"Colon Cancer\".",
    "example_ar": "تعلمت معنى كلمة \"Colon Cancer\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_16",
    "section_id": "sec-9",
    "word": "Breast Cancer",
    "meaning": "سرطان الثدي",
    "pronunciation": "/breast cancer/",
    "example": "I learned the meaning of \"Breast Cancer\".",
    "example_ar": "تعلمت معنى كلمة \"Breast Cancer\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_17",
    "section_id": "sec-9",
    "word": "Chest Infection",
    "meaning": "عدوى تنفسية",
    "pronunciation": "/chest infection/",
    "example": "I learned the meaning of \"Chest Infection\".",
    "example_ar": "تعلمت معنى كلمة \"Chest Infection\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_18",
    "section_id": "sec-9",
    "word": "Chest Pain",
    "meaning": "ألم في الصدر",
    "pronunciation": "/chest pain/",
    "example": "I learned the meaning of \"Chest Pain\".",
    "example_ar": "تعلمت معنى كلمة \"Chest Pain\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_19",
    "section_id": "sec-9",
    "word": "Chickenpox",
    "meaning": "الجدري",
    "pronunciation": "/chickenpox/",
    "example": "I learned the meaning of \"Chickenpox\".",
    "example_ar": "تعلمت معنى كلمة \"Chickenpox\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_20",
    "section_id": "sec-9",
    "word": "Cold",
    "meaning": "البرد",
    "pronunciation": "/cold/",
    "example": "I learned the meaning of \"Cold\".",
    "example_ar": "تعلمت معنى كلمة \"Cold\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_21",
    "section_id": "sec-9",
    "word": "Coma",
    "meaning": "غيبوبة",
    "pronunciation": "/coma/",
    "example": "I learned the meaning of \"Coma\".",
    "example_ar": "تعلمت معنى كلمة \"Coma\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_22",
    "section_id": "sec-9",
    "word": "Cough",
    "meaning": "كحة",
    "pronunciation": "/cough/",
    "example": "I learned the meaning of \"Cough\".",
    "example_ar": "تعلمت معنى كلمة \"Cough\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_23",
    "section_id": "sec-9",
    "word": "Constipation",
    "meaning": "إمساك",
    "pronunciation": "/constipation/",
    "example": "I learned the meaning of \"Constipation\".",
    "example_ar": "تعلمت معنى كلمة \"Constipation\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_24",
    "section_id": "sec-9",
    "word": "Diarrhea",
    "meaning": "إسهال",
    "pronunciation": "/diarrhea/",
    "example": "I learned the meaning of \"Diarrhea\".",
    "example_ar": "تعلمت معنى كلمة \"Diarrhea\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_25",
    "section_id": "sec-9",
    "word": "Depression",
    "meaning": "اكتئاب",
    "pronunciation": "/depression/",
    "example": "I learned the meaning of \"Depression\".",
    "example_ar": "تعلمت معنى كلمة \"Depression\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_26",
    "section_id": "sec-9",
    "word": "Diabetes",
    "meaning": "السكري",
    "pronunciation": "/diabetes/",
    "example": "I learned the meaning of \"Diabetes\".",
    "example_ar": "تعلمت معنى كلمة \"Diabetes\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_27",
    "section_id": "sec-9",
    "word": "Epilepsy",
    "meaning": "الصرع",
    "pronunciation": "/epilepsy/",
    "example": "I learned the meaning of \"Epilepsy\".",
    "example_ar": "تعلمت معنى كلمة \"Epilepsy\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_28",
    "section_id": "sec-9",
    "word": "Fever",
    "meaning": "الحمى",
    "pronunciation": "/fever/",
    "example": "I learned the meaning of \"Fever\".",
    "example_ar": "تعلمت معنى كلمة \"Fever\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_29",
    "section_id": "sec-9",
    "word": "Gall Stones",
    "meaning": "حصوات المرارة",
    "pronunciation": "/gall stones/",
    "example": "I learned the meaning of \"Gall Stones\".",
    "example_ar": "تعلمت معنى كلمة \"Gall Stones\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_30",
    "section_id": "sec-9",
    "word": "Gout",
    "meaning": "النقرس",
    "pronunciation": "/gout/",
    "example": "I learned the meaning of \"Gout\".",
    "example_ar": "تعلمت معنى كلمة \"Gout\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_31",
    "section_id": "sec-9",
    "word": "Ureter Stones",
    "meaning": "حصوات الحالب",
    "pronunciation": "/ureter stones/",
    "example": "I learned the meaning of \"Ureter Stones\".",
    "example_ar": "تعلمت معنى كلمة \"Ureter Stones\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_32",
    "section_id": "sec-9",
    "word": "Heart Diseases",
    "meaning": "أمراض القلب",
    "pronunciation": "/heart diseases/",
    "example": "I learned the meaning of \"Heart Diseases\".",
    "example_ar": "تعلمت معنى كلمة \"Heart Diseases\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_33",
    "section_id": "sec-9",
    "word": "Itching",
    "meaning": "حكة",
    "pronunciation": "/itching/",
    "example": "I learned the meaning of \"Itching\".",
    "example_ar": "تعلمت معنى كلمة \"Itching\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_34",
    "section_id": "sec-9",
    "word": "Insomnia",
    "meaning": "الأرق",
    "pronunciation": "/insomnia/",
    "example": "I learned the meaning of \"Insomnia\".",
    "example_ar": "تعلمت معنى كلمة \"Insomnia\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_35",
    "section_id": "sec-9",
    "word": "Malnutrition",
    "meaning": "سوء التغذية",
    "pronunciation": "/malnutrition/",
    "example": "I learned the meaning of \"Malnutrition\".",
    "example_ar": "تعلمت معنى كلمة \"Malnutrition\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_36",
    "section_id": "sec-9",
    "word": "Migraine",
    "meaning": "صداع نصفي",
    "pronunciation": "/migraine/",
    "example": "I learned the meaning of \"Migraine\".",
    "example_ar": "تعلمت معنى كلمة \"Migraine\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_37",
    "section_id": "sec-9",
    "word": "Obesity",
    "meaning": "السمنة",
    "pronunciation": "/obesity/",
    "example": "I learned the meaning of \"Obesity\".",
    "example_ar": "تعلمت معنى كلمة \"Obesity\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_38",
    "section_id": "sec-9",
    "word": "Pneumonia",
    "meaning": "التهاب رئوي",
    "pronunciation": "/pneumonia/",
    "example": "I learned the meaning of \"Pneumonia\".",
    "example_ar": "تعلمت معنى كلمة \"Pneumonia\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_39",
    "section_id": "sec-9",
    "word": "Tonsillitis",
    "meaning": "التهاب اللوز",
    "pronunciation": "/tonsillitis/",
    "example": "I learned the meaning of \"Tonsillitis\".",
    "example_ar": "تعلمت معنى كلمة \"Tonsillitis\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_40",
    "section_id": "sec-9",
    "word": "Stroke",
    "meaning": "جلطة بالمخ",
    "pronunciation": "/stroke/",
    "example": "I learned the meaning of \"Stroke\".",
    "example_ar": "تعلمت معنى كلمة \"Stroke\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_41",
    "section_id": "sec-9",
    "word": "Schizophrenia",
    "meaning": "انفصام الشخصية",
    "pronunciation": "/schizophrenia/",
    "example": "I learned the meaning of \"Schizophrenia\".",
    "example_ar": "تعلمت معنى كلمة \"Schizophrenia\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_42",
    "section_id": "sec-9",
    "word": "Vaginitis",
    "meaning": "التهاب المهبل",
    "pronunciation": "/vaginitis/",
    "example": "I learned the meaning of \"Vaginitis\".",
    "example_ar": "تعلمت معنى كلمة \"Vaginitis\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_43",
    "section_id": "sec-9",
    "word": "Headache",
    "meaning": "صداع",
    "pronunciation": "/headache/",
    "example": "I learned the meaning of \"Headache\".",
    "example_ar": "تعلمت معنى كلمة \"Headache\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-9_44",
    "section_id": "sec-9",
    "word": "Toothache",
    "meaning": "ألم الأسنان",
    "pronunciation": "/toothache/",
    "example": "I learned the meaning of \"Toothache\".",
    "example_ar": "تعلمت معنى كلمة \"Toothache\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_1",
    "section_id": "sec-10",
    "word": "Saturday",
    "meaning": "السبت",
    "pronunciation": "/saturday/",
    "example": "I learned the meaning of \"Saturday\".",
    "example_ar": "تعلمت معنى كلمة \"Saturday\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_2",
    "section_id": "sec-10",
    "word": "Sunday",
    "meaning": "الأحد",
    "pronunciation": "/sunday/",
    "example": "I learned the meaning of \"Sunday\".",
    "example_ar": "تعلمت معنى كلمة \"Sunday\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_3",
    "section_id": "sec-10",
    "word": "Monday",
    "meaning": "الإثنين",
    "pronunciation": "/monday/",
    "example": "I learned the meaning of \"Monday\".",
    "example_ar": "تعلمت معنى كلمة \"Monday\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_4",
    "section_id": "sec-10",
    "word": "Tuesday",
    "meaning": "الثلاثاء",
    "pronunciation": "/tuesday/",
    "example": "I learned the meaning of \"Tuesday\".",
    "example_ar": "تعلمت معنى كلمة \"Tuesday\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_5",
    "section_id": "sec-10",
    "word": "Wednesday",
    "meaning": "الأربعاء",
    "pronunciation": "/wednesday/",
    "example": "I learned the meaning of \"Wednesday\".",
    "example_ar": "تعلمت معنى كلمة \"Wednesday\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_6",
    "section_id": "sec-10",
    "word": "Thursday",
    "meaning": "الخميس",
    "pronunciation": "/thursday/",
    "example": "I learned the meaning of \"Thursday\".",
    "example_ar": "تعلمت معنى كلمة \"Thursday\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_7",
    "section_id": "sec-10",
    "word": "Friday",
    "meaning": "الجمعة",
    "pronunciation": "/friday/",
    "example": "I learned the meaning of \"Friday\".",
    "example_ar": "تعلمت معنى كلمة \"Friday\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_8",
    "section_id": "sec-10",
    "word": "Day",
    "meaning": "يوم",
    "pronunciation": "/day/",
    "example": "I learned the meaning of \"Day\".",
    "example_ar": "تعلمت معنى كلمة \"Day\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_9",
    "section_id": "sec-10",
    "word": "Birthday",
    "meaning": "عيد ميلاد",
    "pronunciation": "/birthday/",
    "example": "I learned the meaning of \"Birthday\".",
    "example_ar": "تعلمت معنى كلمة \"Birthday\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_10",
    "section_id": "sec-10",
    "word": "Mothers Day",
    "meaning": "عيد الأم",
    "pronunciation": "/mothers day/",
    "example": "I learned the meaning of \"Mothers Day\".",
    "example_ar": "تعلمت معنى كلمة \"Mothers Day\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_11",
    "section_id": "sec-10",
    "word": "Valentine",
    "meaning": "عيد الحب",
    "pronunciation": "/valentine/",
    "example": "I learned the meaning of \"Valentine\".",
    "example_ar": "تعلمت معنى كلمة \"Valentine\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_12",
    "section_id": "sec-10",
    "word": "Holiday",
    "meaning": "إجازة",
    "pronunciation": "/holiday/",
    "example": "I learned the meaning of \"Holiday\".",
    "example_ar": "تعلمت معنى كلمة \"Holiday\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_13",
    "section_id": "sec-10",
    "word": "Vacation",
    "meaning": "إجازة",
    "pronunciation": "/vacation/",
    "example": "I learned the meaning of \"Vacation\".",
    "example_ar": "تعلمت معنى كلمة \"Vacation\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_14",
    "section_id": "sec-10",
    "word": "Sinai Liberation Day",
    "meaning": "عيد تحرير سيناء",
    "pronunciation": "/sinai liberation day/",
    "example": "I learned the meaning of \"Sinai Liberation Day\".",
    "example_ar": "تعلمت معنى كلمة \"Sinai Liberation Day\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_15",
    "section_id": "sec-10",
    "word": "Christmas",
    "meaning": "الكريسماس",
    "pronunciation": "/christmas/",
    "example": "I learned the meaning of \"Christmas\".",
    "example_ar": "تعلمت معنى كلمة \"Christmas\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_16",
    "section_id": "sec-10",
    "word": "Easter",
    "meaning": "شم النسيم",
    "pronunciation": "/easter/",
    "example": "I learned the meaning of \"Easter\".",
    "example_ar": "تعلمت معنى كلمة \"Easter\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_17",
    "section_id": "sec-10",
    "word": "Eid al-Fitr",
    "meaning": "عيد الفطر",
    "pronunciation": "/eid al-fitr/",
    "example": "I learned the meaning of \"Eid al-Fitr\".",
    "example_ar": "تعلمت معنى كلمة \"Eid al-Fitr\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_18",
    "section_id": "sec-10",
    "word": "Eid al-Adha",
    "meaning": "عيد الأضحى",
    "pronunciation": "/eid al-adha/",
    "example": "I learned the meaning of \"Eid al-Adha\".",
    "example_ar": "تعلمت معنى كلمة \"Eid al-Adha\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_19",
    "section_id": "sec-10",
    "word": "Armed Forces Day",
    "meaning": "عيد الشرطة",
    "pronunciation": "/armed forces day/",
    "example": "I learned the meaning of \"Armed Forces Day\".",
    "example_ar": "تعلمت معنى كلمة \"Armed Forces Day\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_20",
    "section_id": "sec-10",
    "word": "Labour Day",
    "meaning": "عيد العمال",
    "pronunciation": "/labour day/",
    "example": "I learned the meaning of \"Labour Day\".",
    "example_ar": "تعلمت معنى كلمة \"Labour Day\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_21",
    "section_id": "sec-10",
    "word": "Month",
    "meaning": "شهر",
    "pronunciation": "/month/",
    "example": "I learned the meaning of \"Month\".",
    "example_ar": "تعلمت معنى كلمة \"Month\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_22",
    "section_id": "sec-10",
    "word": "Week",
    "meaning": "أسبوع",
    "pronunciation": "/week/",
    "example": "I learned the meaning of \"Week\".",
    "example_ar": "تعلمت معنى كلمة \"Week\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_23",
    "section_id": "sec-10",
    "word": "Year",
    "meaning": "سنة",
    "pronunciation": "/year/",
    "example": "I learned the meaning of \"Year\".",
    "example_ar": "تعلمت معنى كلمة \"Year\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_24",
    "section_id": "sec-10",
    "word": "Century",
    "meaning": "قرن",
    "pronunciation": "/century/",
    "example": "I learned the meaning of \"Century\".",
    "example_ar": "تعلمت معنى كلمة \"Century\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_25",
    "section_id": "sec-10",
    "word": "January",
    "meaning": "يناير",
    "pronunciation": "/january/",
    "example": "I learned the meaning of \"January\".",
    "example_ar": "تعلمت معنى كلمة \"January\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_26",
    "section_id": "sec-10",
    "word": "February",
    "meaning": "فبراير",
    "pronunciation": "/february/",
    "example": "I learned the meaning of \"February\".",
    "example_ar": "تعلمت معنى كلمة \"February\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_27",
    "section_id": "sec-10",
    "word": "March",
    "meaning": "مارس",
    "pronunciation": "/march/",
    "example": "I learned the meaning of \"March\".",
    "example_ar": "تعلمت معنى كلمة \"March\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_28",
    "section_id": "sec-10",
    "word": "April",
    "meaning": "أبريل",
    "pronunciation": "/april/",
    "example": "I learned the meaning of \"April\".",
    "example_ar": "تعلمت معنى كلمة \"April\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_29",
    "section_id": "sec-10",
    "word": "May",
    "meaning": "مايو",
    "pronunciation": "/may/",
    "example": "I learned the meaning of \"May\".",
    "example_ar": "تعلمت معنى كلمة \"May\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_30",
    "section_id": "sec-10",
    "word": "June",
    "meaning": "يونيو",
    "pronunciation": "/june/",
    "example": "I learned the meaning of \"June\".",
    "example_ar": "تعلمت معنى كلمة \"June\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_31",
    "section_id": "sec-10",
    "word": "July",
    "meaning": "يوليو",
    "pronunciation": "/july/",
    "example": "I learned the meaning of \"July\".",
    "example_ar": "تعلمت معنى كلمة \"July\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_32",
    "section_id": "sec-10",
    "word": "August",
    "meaning": "أغسطس",
    "pronunciation": "/august/",
    "example": "I learned the meaning of \"August\".",
    "example_ar": "تعلمت معنى كلمة \"August\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_33",
    "section_id": "sec-10",
    "word": "September",
    "meaning": "سبتمبر",
    "pronunciation": "/september/",
    "example": "I learned the meaning of \"September\".",
    "example_ar": "تعلمت معنى كلمة \"September\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_34",
    "section_id": "sec-10",
    "word": "October",
    "meaning": "أكتوبر",
    "pronunciation": "/october/",
    "example": "I learned the meaning of \"October\".",
    "example_ar": "تعلمت معنى كلمة \"October\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_35",
    "section_id": "sec-10",
    "word": "November",
    "meaning": "نوفمبر",
    "pronunciation": "/november/",
    "example": "I learned the meaning of \"November\".",
    "example_ar": "تعلمت معنى كلمة \"November\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_36",
    "section_id": "sec-10",
    "word": "December",
    "meaning": "ديسمبر",
    "pronunciation": "/december/",
    "example": "I learned the meaning of \"December\".",
    "example_ar": "تعلمت معنى كلمة \"December\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_37",
    "section_id": "sec-10",
    "word": "Season",
    "meaning": "فصل",
    "pronunciation": "/season/",
    "example": "I learned the meaning of \"Season\".",
    "example_ar": "تعلمت معنى كلمة \"Season\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_38",
    "section_id": "sec-10",
    "word": "Summer",
    "meaning": "الصيف",
    "pronunciation": "/summer/",
    "example": "I learned the meaning of \"Summer\".",
    "example_ar": "تعلمت معنى كلمة \"Summer\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_39",
    "section_id": "sec-10",
    "word": "Winter",
    "meaning": "الشتاء",
    "pronunciation": "/winter/",
    "example": "I learned the meaning of \"Winter\".",
    "example_ar": "تعلمت معنى كلمة \"Winter\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_40",
    "section_id": "sec-10",
    "word": "Autumn / Fall",
    "meaning": "الخريف",
    "pronunciation": "/autumn/",
    "example": "I learned the meaning of \"Autumn\".",
    "example_ar": "تعلمت معنى كلمة \"Autumn\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-10_41",
    "section_id": "sec-10",
    "word": "Spring",
    "meaning": "الربيع",
    "pronunciation": "/spring/",
    "example": "I learned the meaning of \"Spring\".",
    "example_ar": "تعلمت معنى كلمة \"Spring\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-11_1",
    "section_id": "sec-11",
    "word": "Muharram",
    "meaning": "محرم",
    "pronunciation": "/muharram/",
    "example": "I learned the meaning of \"Muharram\".",
    "example_ar": "تعلمت معنى كلمة \"Muharram\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-11_2",
    "section_id": "sec-11",
    "word": "Safar",
    "meaning": "صفر",
    "pronunciation": "/safar/",
    "example": "I learned the meaning of \"Safar\".",
    "example_ar": "تعلمت معنى كلمة \"Safar\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-11_3",
    "section_id": "sec-11",
    "word": "Rabi al-awwal",
    "meaning": "ربيع الأول",
    "pronunciation": "/rabi al-awwal/",
    "example": "I learned the meaning of \"Rabi al-awwal\".",
    "example_ar": "تعلمت معنى كلمة \"Rabi al-awwal\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-11_4",
    "section_id": "sec-11",
    "word": "Rabi al-Thani",
    "meaning": "ربيع الثاني",
    "pronunciation": "/rabi al-thani/",
    "example": "I learned the meaning of \"Rabi al-Thani\".",
    "example_ar": "تعلمت معنى كلمة \"Rabi al-Thani\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-11_5",
    "section_id": "sec-11",
    "word": "Jumada al-awwal",
    "meaning": "جمادى الأول",
    "pronunciation": "/jumada al-awwal/",
    "example": "I learned the meaning of \"Jumada al-awwal\".",
    "example_ar": "تعلمت معنى كلمة \"Jumada al-awwal\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-11_6",
    "section_id": "sec-11",
    "word": "Jumada al-Thani",
    "meaning": "جمادى الثاني",
    "pronunciation": "/jumada al-thani/",
    "example": "I learned the meaning of \"Jumada al-Thani\".",
    "example_ar": "تعلمت معنى كلمة \"Jumada al-Thani\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-11_7",
    "section_id": "sec-11",
    "word": "Rajab",
    "meaning": "رجب",
    "pronunciation": "/rajab/",
    "example": "I learned the meaning of \"Rajab\".",
    "example_ar": "تعلمت معنى كلمة \"Rajab\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-11_8",
    "section_id": "sec-11",
    "word": "Sha'ban",
    "meaning": "شعبان",
    "pronunciation": "/sha'ban/",
    "example": "I learned the meaning of \"Sha'ban\".",
    "example_ar": "تعلمت معنى كلمة \"Sha'ban\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-11_9",
    "section_id": "sec-11",
    "word": "Ramadan",
    "meaning": "رمضان",
    "pronunciation": "/ramadan/",
    "example": "I learned the meaning of \"Ramadan\".",
    "example_ar": "تعلمت معنى كلمة \"Ramadan\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-11_10",
    "section_id": "sec-11",
    "word": "Shawwal",
    "meaning": "شوال",
    "pronunciation": "/shawwal/",
    "example": "I learned the meaning of \"Shawwal\".",
    "example_ar": "تعلمت معنى كلمة \"Shawwal\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-11_11",
    "section_id": "sec-11",
    "word": "Dhul Qa'dah",
    "meaning": "ذو القعدة",
    "pronunciation": "/dhul qa'dah/",
    "example": "I learned the meaning of \"Dhul Qa'dah\".",
    "example_ar": "تعلمت معنى كلمة \"Dhul Qa'dah\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_sec-11_12",
    "section_id": "sec-11",
    "word": "Dhul Hijjah",
    "meaning": "ذو الحجة",
    "pronunciation": "/dhul hijjah/",
    "example": "I learned the meaning of \"Dhul Hijjah\".",
    "example_ar": "تعلمت معنى كلمة \"Dhul Hijjah\".",
    "part_of_speech": "Noun",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-4_1",
    "section_id": "sec-4",
    "word": "Adopt",
    "meaning": "يتبنى",
    "pronunciation": "/əˈdɑːpt/",
    "example": "They decided to adopt a child.",
    "example_ar": "قرروا أن يتبنوا طفلاً.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-4_2",
    "section_id": "sec-4",
    "word": "Raise",
    "meaning": "يربي / ينشئ",
    "pronunciation": "/reɪz/",
    "example": "Her grandparents helped raise her.",
    "example_ar": "ساعد جداها في تربيتها.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-4_3",
    "section_id": "sec-4",
    "word": "Resemble",
    "meaning": "يشبه",
    "pronunciation": "/rɪˈzem.bəl/",
    "example": "He closely resembles his father.",
    "example_ar": "هو يشبه والده كثيراً.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-4_4",
    "section_id": "sec-4",
    "word": "Inherit",
    "meaning": "يرث",
    "pronunciation": "/ɪnˈher.ɪt/",
    "example": "She will inherit the family house.",
    "example_ar": "سوف ترث منزل العائلة.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-4_5",
    "section_id": "sec-4",
    "word": "Gather",
    "meaning": "يجتمع / يلتم",
    "pronunciation": "/ˈɡæð.ər/",
    "example": "The whole family gathers on Fridays.",
    "example_ar": "تجتمع العائلة كلها يوم الجمعة.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-4_6",
    "section_id": "sec-4",
    "word": "Nurture",
    "meaning": "يرعى / يغذي",
    "pronunciation": "/ˈnɜːr.tʃər/",
    "example": "Parents nurture their children with love.",
    "example_ar": "يرعى الآباء أبناءهم بالحب.",
    "part_of_speech": "Verb",
    "difficulty": "advanced",
    "related_words": []
  },
  {
    "id": "w_verb_sec-4_7",
    "section_id": "sec-4",
    "word": "Support",
    "meaning": "يدعم / يساند",
    "pronunciation": "/səˈpɔːrt/",
    "example": "Family members always support each other.",
    "example_ar": "أفراد العائلة يساندون بعضهم دائماً.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-4_8",
    "section_id": "sec-4",
    "word": "Comfort",
    "meaning": "يواسي / يريح",
    "pronunciation": "/ˈkʌm.fərt/",
    "example": "She comforted her crying brother.",
    "example_ar": "واست أخيها الباكي.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-5_1",
    "section_id": "sec-5",
    "word": "Propose",
    "meaning": "يطلب يد للزواج",
    "pronunciation": "/prəˈpoʊz/",
    "example": "He proposed to her in Paris.",
    "example_ar": "طلب يدها للزواج في باريس.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-5_2",
    "section_id": "sec-5",
    "word": "Celebrate",
    "meaning": "يحتفل",
    "pronunciation": "/ˈsel.ə.breɪt/",
    "example": "They celebrated their tenth wedding anniversary.",
    "example_ar": "احتفلوا بذكرى زواجهم العاشرة.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-5_3",
    "section_id": "sec-5",
    "word": "Congratulate",
    "meaning": "يهنئ",
    "pronunciation": "/kənˈɡrætʃ.ə.leɪt/",
    "example": "We congratulated the newlyweds.",
    "example_ar": "هنأنا العروسين.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-5_4",
    "section_id": "sec-5",
    "word": "Commit",
    "meaning": "يلتزم",
    "pronunciation": "/kəˈmɪt/",
    "example": "They committed to building a life together.",
    "example_ar": "التزموا ببناء حياة معاً.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-5_5",
    "section_id": "sec-5",
    "word": "Vow",
    "meaning": "يعاهد / ينذر",
    "pronunciation": "/vaʊ/",
    "example": "They vowed to love and respect each other.",
    "example_ar": "تعاهدوا على أن يحب ويحترم كل منهما الآخر.",
    "part_of_speech": "Verb",
    "difficulty": "advanced",
    "related_words": []
  },
  {
    "id": "w_verb_sec-5_6",
    "section_id": "sec-5",
    "word": "Cherish",
    "meaning": "يقدر / يعتز بـ",
    "pronunciation": "/ˈtʃer.ɪʃ/",
    "example": "He cherishes every moment with his wife.",
    "example_ar": "هو يعتز بكل لحظة مع زوجته.",
    "part_of_speech": "Verb",
    "difficulty": "advanced",
    "related_words": []
  },
  {
    "id": "w_verb_sec-5_7",
    "section_id": "sec-5",
    "word": "Invite",
    "meaning": "يدعو",
    "pronunciation": "/ɪnˈvaɪt/",
    "example": "We invited two hundred guests to the wedding.",
    "example_ar": "دعونا مئتي ضيف لحفل الزفاف.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-6_1",
    "section_id": "sec-6",
    "word": "Breathe",
    "meaning": "يتنفس",
    "pronunciation": "/briːð/",
    "example": "Take a deep breath and breathe slowly.",
    "example_ar": "خذ نفساً عميقاً وتنفس ببطء.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-6_2",
    "section_id": "sec-6",
    "word": "Pump",
    "meaning": "يضخ",
    "pronunciation": "/pʌmp/",
    "example": "The heart pumps blood through the body.",
    "example_ar": "يضخ القلب الدم عبر الجسم.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-6_3",
    "section_id": "sec-6",
    "word": "Digest",
    "meaning": "يهضم",
    "pronunciation": "/daɪˈdʒest/",
    "example": "The stomach digests food over several hours.",
    "example_ar": "تهضم المعدة الطعام على مدى عدة ساعات.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-6_4",
    "section_id": "sec-6",
    "word": "Filter",
    "meaning": "يصفي / ينقي",
    "pronunciation": "/ˈfɪl.tər/",
    "example": "Kidneys filter waste from the bloodstream.",
    "example_ar": "تقوم الكلى بتصفية الفضلات من مجرى الدم.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-6_5",
    "section_id": "sec-6",
    "word": "Circulate",
    "meaning": "يدور / يسري",
    "pronunciation": "/ˈsɜːr.kjə.leɪt/",
    "example": "Blood circulates through blood vessels.",
    "example_ar": "يدور الدم عبر الأوعية الدموية.",
    "part_of_speech": "Verb",
    "difficulty": "advanced",
    "related_words": []
  },
  {
    "id": "w_verb_sec-6_6",
    "section_id": "sec-6",
    "word": "Swallow",
    "meaning": "يبتلع",
    "pronunciation": "/ˈswɑː.loʊ/",
    "example": "Chew your food well before you swallow.",
    "example_ar": "امضغ طعامك جيداً قبل أن تبتلع.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-9_1",
    "section_id": "sec-9",
    "word": "Examine",
    "meaning": "يفحص طبياً",
    "pronunciation": "/ɪɡˈzæm.ɪn/",
    "example": "The doctor examined the patient carefully.",
    "example_ar": "فحص الطبيب المريض بعناية.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-9_2",
    "section_id": "sec-9",
    "word": "Diagnose",
    "meaning": "يشخص",
    "pronunciation": "/ˌdaɪ.əɡˈnoʊz/",
    "example": "The clinic diagnosed the infection early.",
    "example_ar": "شخصت العيادة العدوى مبكراً.",
    "part_of_speech": "Verb",
    "difficulty": "advanced",
    "related_words": []
  },
  {
    "id": "w_verb_sec-9_3",
    "section_id": "sec-9",
    "word": "Prescribe",
    "meaning": "يصف دواء (روشتة)",
    "pronunciation": "/prɪˈskraɪb/",
    "example": "The doctor prescribed antibiotics.",
    "example_ar": "وصف الطبيب مضادات حيوية.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-9_4",
    "section_id": "sec-9",
    "word": "Recover",
    "meaning": "يتعافى / يشفى",
    "pronunciation": "/rɪˈkʌv.ər/",
    "example": "She recovered quickly from the flu.",
    "example_ar": "تعافت بسرعة من الإنفلونزا.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-9_5",
    "section_id": "sec-9",
    "word": "Sneeze",
    "meaning": "يعطس",
    "pronunciation": "/sniːz/",
    "example": "Cover your mouth when you sneeze.",
    "example_ar": "غطِ فمك عندما تعطس.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-9_6",
    "section_id": "sec-9",
    "word": "Cough",
    "meaning": "يكح / يسعل",
    "pronunciation": "/kɑːf/",
    "example": "He had a dry cough all night.",
    "example_ar": "كان يعاني من سعال جاف طوال الليل.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-9_7",
    "section_id": "sec-9",
    "word": "Faint",
    "meaning": "يغمى عليه",
    "pronunciation": "/feɪnt/",
    "example": "She felt dizzy and fainted from dehydration.",
    "example_ar": "شعرت بالدوار وأغمي عليها من الجفاف.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-9_8",
    "section_id": "sec-9",
    "word": "Inject",
    "meaning": "يحقن",
    "pronunciation": "/ɪnˈdʒekt/",
    "example": "The nurse injected the vaccine gently.",
    "example_ar": "حقنت الممرضة اللقاح بلطف.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-13_1",
    "section_id": "sec-13",
    "word": "Wear",
    "meaning": "يرتدي / يلبس",
    "pronunciation": "/wer/",
    "example": "He wears a warm jacket in winter.",
    "example_ar": "يرتدي سترة دافئة في الشتاء.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-13_2",
    "section_id": "sec-13",
    "word": "Try on",
    "meaning": "يقيس ملابس",
    "pronunciation": "/traɪ ɑːn/",
    "example": "Can I try on this shirt in medium?",
    "example_ar": "هل يمكنني قياس هذا القميص بمقاس وسط؟",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-13_3",
    "section_id": "sec-13",
    "word": "Take off",
    "meaning": "يخلع ملابس",
    "pronunciation": "/teɪk ɔːf/",
    "example": "Please take off your shoes at the entrance.",
    "example_ar": "يرجى خلع حذائك عند المدخل.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-13_4",
    "section_id": "sec-13",
    "word": "Button",
    "meaning": "يزرر",
    "pronunciation": "/ˈbʌt.ən/",
    "example": "He buttoned his suit before the meeting.",
    "example_ar": "زرر بدلته قبل الاجتماع.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-13_5",
    "section_id": "sec-13",
    "word": "Zip",
    "meaning": "يقفل السوستة",
    "pronunciation": "/zɪp/",
    "example": "Zip up your coat, it is chilly outside.",
    "example_ar": "أقفل سوستة معطفك، الجو بارد بالخارج.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-13_6",
    "section_id": "sec-13",
    "word": "Iron",
    "meaning": "يكوي",
    "pronunciation": "/ˈaɪ.ərn/",
    "example": "I need to iron my shirt for work.",
    "example_ar": "أحتاج إلى كي قميصي للعمل.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-13_7",
    "section_id": "sec-13",
    "word": "Fold",
    "meaning": "يطوي / يطبق",
    "pronunciation": "/foʊld/",
    "example": "She neatly folded the clean laundry.",
    "example_ar": "طوت الغسيل النظيف بعناية.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-15_1",
    "section_id": "sec-15",
    "word": "Compete",
    "meaning": "يتنافس",
    "pronunciation": "/kəmˈpiːt/",
    "example": "Athletes from fifty nations compete today.",
    "example_ar": "يتنافس رياضيون من خمسين دولة اليوم.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-15_2",
    "section_id": "sec-15",
    "word": "Train",
    "meaning": "يتدرب",
    "pronunciation": "/treɪn/",
    "example": "She trains five days every week.",
    "example_ar": "تتدرب خمسة أيام في كل أسبوع.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-15_3",
    "section_id": "sec-15",
    "word": "Score",
    "meaning": "يسجل هدفاً / نقطة",
    "pronunciation": "/skɔːr/",
    "example": "He scored the winning goal in extra time.",
    "example_ar": "سجل هدف الفوز في الوقت الإضافي.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-15_4",
    "section_id": "sec-15",
    "word": "Defeat",
    "meaning": "يهزم",
    "pronunciation": "/dɪˈfiːt/",
    "example": "Our team defeated the champions.",
    "example_ar": "هزم فريقنا الأبطال.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-15_5",
    "section_id": "sec-15",
    "word": "Stretch",
    "meaning": "يمدد عضلاته",
    "pronunciation": "/stretʃ/",
    "example": "Always stretch before exercising.",
    "example_ar": "قم دائماً بتمديد عضلاتك قبل التمرين.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-16_1",
    "section_id": "sec-16",
    "word": "Kick",
    "meaning": "يركل",
    "pronunciation": "/kɪk/",
    "example": "He kicked the ball into the top corner.",
    "example_ar": "ركل الكرة في الزاوية العليا.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-16_2",
    "section_id": "sec-16",
    "word": "Pass",
    "meaning": "يمرر الكرة",
    "pronunciation": "/pæs/",
    "example": "Pass the ball to the open winger.",
    "example_ar": "مرر الكرة إلى الجناح الخالي.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-16_3",
    "section_id": "sec-16",
    "word": "Dribble",
    "meaning": "يراوغ بالكرة",
    "pronunciation": "/ˈdrɪb.əl/",
    "example": "The striker dribbled past two defenders.",
    "example_ar": "راوغ المهاجم مدافعين اثنين.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-16_4",
    "section_id": "sec-16",
    "word": "Tackle",
    "meaning": "يقطع الكرة بمهارة",
    "pronunciation": "/ˈtæk.əl/",
    "example": "The defender made a clean tackle.",
    "example_ar": "قام المدافع بقطع نظيف للكرة.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-16_5",
    "section_id": "sec-16",
    "word": "Foul",
    "meaning": "يرتكب خطأ",
    "pronunciation": "/faʊl/",
    "example": "The referee whistled for a dangerous foul.",
    "example_ar": "أطلق الحكم صافرته لخطأ خطير.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-16_6",
    "section_id": "sec-16",
    "word": "Assist",
    "meaning": "يصنع هدفاً",
    "pronunciation": "/əˈsɪst/",
    "example": "He assisted two goals in the derby.",
    "example_ar": "صنع هدفين في مباراة الديربي.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-17_1",
    "section_id": "sec-17",
    "word": "Lift",
    "meaning": "يرفع أوزان",
    "pronunciation": "/lɪft/",
    "example": "He lifts heavy dumbbells at the gym.",
    "example_ar": "يرفع أوزاناً ثقيلة في الجيم.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-17_2",
    "section_id": "sec-17",
    "word": "Squat",
    "meaning": "يقرفص (تمرين السكوات)",
    "pronunciation": "/skwɑːt/",
    "example": "Squats strengthen your leg muscles.",
    "example_ar": "تمارين السكوات تقوي عضلات ساقيك.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-17_3",
    "section_id": "sec-17",
    "word": "Sweat",
    "meaning": "يعرق",
    "pronunciation": "/swet/",
    "example": "I sweated through an intense cardio session.",
    "example_ar": "عرقت بشدة خلال جلسة تمارين قلبية مكثفة.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-17_4",
    "section_id": "sec-17",
    "word": "Burn",
    "meaning": "يحرق سعرات",
    "pronunciation": "/bɜːrn/",
    "example": "Running burns significant calories.",
    "example_ar": "الجري يحرق سعرات حرارية كبيرة.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-17_5",
    "section_id": "sec-17",
    "word": "Recover",
    "meaning": "يستعيد الاستشفاء العضلي",
    "pronunciation": "/rɪˈkʌv.ər/",
    "example": "Muscles need rest to recover properly.",
    "example_ar": "تحتاج العضلات إلى راحة للتعافي بشكل سليم.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-19_1",
    "section_id": "sec-19",
    "word": "Commute",
    "meaning": "يتنقل يومياً للعمل",
    "pronunciation": "/kəˈmjuːt/",
    "example": "I commute forty minutes by train daily.",
    "example_ar": "أتنقل لمدة أربعين دقيقة بالقطار يومياً.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-19_2",
    "section_id": "sec-19",
    "word": "Board",
    "meaning": "يصعد (طائرة / قطار / حافلة)",
    "pronunciation": "/bɔːrd/",
    "example": "Passengers are now boarding gate four.",
    "example_ar": "يصعد الركاب الآن عند البوابة الرابعة.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-19_3",
    "section_id": "sec-19",
    "word": "Depart",
    "meaning": "يغادر / ينطلق",
    "pronunciation": "/dɪˈpɑːrt/",
    "example": "The high-speed train departs at noon.",
    "example_ar": "ينطلق القطار السريع في ظهيرة اليوم.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-19_4",
    "section_id": "sec-19",
    "word": "Arrive",
    "meaning": "يصل",
    "pronunciation": "/əˈraɪv/",
    "example": "The flight arrived right on schedule.",
    "example_ar": "وصلت الرحلة تماماً في موعدها.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-19_5",
    "section_id": "sec-19",
    "word": "Transfer",
    "meaning": "يبدل خط / يحول",
    "pronunciation": "/trænsˈfɜːr/",
    "example": "You need to transfer to the red metro line.",
    "example_ar": "تحتاج إلى التبديل إلى خط المترو الأحمر.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-19_6",
    "section_id": "sec-19",
    "word": "Hail",
    "meaning": "يشير لتاكسي في الشارع",
    "pronunciation": "/heɪl/",
    "example": "We stood on the corner and hailed a cab.",
    "example_ar": "وقفنا على الناصية وأشرنا لسيارة أجرة.",
    "part_of_speech": "Verb",
    "difficulty": "advanced",
    "related_words": []
  },
  {
    "id": "w_verb_sec-19_7",
    "section_id": "sec-19",
    "word": "Delay",
    "meaning": "يتأخر / يؤجل",
    "pronunciation": "/dɪˈleɪ/",
    "example": "The flight was delayed due to heavy fog.",
    "example_ar": "تأخرت الرحلة بسبب الضباب الكثيف.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-20_1",
    "section_id": "sec-20",
    "word": "Decorate",
    "meaning": "يزين / يديكور",
    "pronunciation": "/ˈdek.ə.reɪt/",
    "example": "They decorated the living room with warm lights.",
    "example_ar": "زينوا غرفة المعيشة بإضاءة دافئة.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-20_2",
    "section_id": "sec-20",
    "word": "Furnish",
    "meaning": "يفرش بالكامل",
    "pronunciation": "/ˈfɜːr.nɪʃ/",
    "example": "The apartment is completely furnished.",
    "example_ar": "الشقة مفروشة بالكامل.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-20_3",
    "section_id": "sec-20",
    "word": "Renovate",
    "meaning": "يجدد / يرمم",
    "pronunciation": "/ˈren.ə.veɪt/",
    "example": "We plan to renovate the old kitchen.",
    "example_ar": "نخطط لتجديد المطبخ القديم.",
    "part_of_speech": "Verb",
    "difficulty": "advanced",
    "related_words": []
  },
  {
    "id": "w_verb_sec-20_4",
    "section_id": "sec-20",
    "word": "Arrange",
    "meaning": "يرتب / ينسق",
    "pronunciation": "/əˈreɪndʒ/",
    "example": "He arranged the books alphabetically.",
    "example_ar": "رتب الكتب أبجدياً.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-20_5",
    "section_id": "sec-20",
    "word": "Lock",
    "meaning": "يقفل بالمفتاح",
    "pronunciation": "/lɑːk/",
    "example": "Make sure you lock the front door.",
    "example_ar": "تأكد من قفل الباب الأمامي بالمفتاح.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-22_1",
    "section_id": "sec-22",
    "word": "Chop",
    "meaning": "يفرم / يقطع قطعاً",
    "pronunciation": "/tʃɑːp/",
    "example": "Chop the onions finely on the board.",
    "example_ar": "افرم البصل ناعماً على اللوح.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-22_2",
    "section_id": "sec-22",
    "word": "Boil",
    "meaning": "يغلي",
    "pronunciation": "/bɔɪl/",
    "example": "Boil the water before adding pasta.",
    "example_ar": "اغلِ الماء قبل إضافة المكرونة.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-22_3",
    "section_id": "sec-22",
    "word": "Fry",
    "meaning": "يقلي",
    "pronunciation": "/fraɪ/",
    "example": "Fry the potatoes in hot olive oil.",
    "example_ar": "اقلِ البطاطس في زيت زيتون ساخن.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-22_4",
    "section_id": "sec-22",
    "word": "Bake",
    "meaning": "يخبز",
    "pronunciation": "/beɪk/",
    "example": "She bakes delicious chocolate cookies.",
    "example_ar": "تخبز كعك شوكولاتة لذيذ.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-22_5",
    "section_id": "sec-22",
    "word": "Pour",
    "meaning": "يصب / يسكب",
    "pronunciation": "/pɔːr/",
    "example": "Pour the milk slowly into the bowl.",
    "example_ar": "صب الحليب ببطء في الوعاء.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-22_6",
    "section_id": "sec-22",
    "word": "Stir",
    "meaning": "يحرك / يقلب بالملعقة",
    "pronunciation": "/stɜːr/",
    "example": "Stir the soup gently while simmering.",
    "example_ar": "قلب الشوربة برفق أثناء الغليان الهادئ.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-22_7",
    "section_id": "sec-22",
    "word": "Peel",
    "meaning": "يقشر",
    "pronunciation": "/piːl/",
    "example": "Peel the apples before blending.",
    "example_ar": "قشر التفاح قبل الخفق.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-22_8",
    "section_id": "sec-22",
    "word": "Whisk",
    "meaning": "يخفق",
    "pronunciation": "/wɪsk/",
    "example": "Whisk the eggs until fluffy.",
    "example_ar": "اخفق البيض حتى يصبح هشاً.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-23_1",
    "section_id": "sec-23",
    "word": "Shower",
    "meaning": "يستحم بالدش",
    "pronunciation": "/ˈʃaʊ.ər/",
    "example": "I shower every morning before breakfast.",
    "example_ar": "أستحم كل صباح قبل الإفطار.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-23_2",
    "section_id": "sec-23",
    "word": "Rinse",
    "meaning": "يشطف بالماء",
    "pronunciation": "/rɪns/",
    "example": "Rinse your hands thoroughly with warm water.",
    "example_ar": "اشطف يديك جيداً بالماء الدافئ.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-23_3",
    "section_id": "sec-23",
    "word": "Brush",
    "meaning": "يفرش أسنانه",
    "pronunciation": "/brʌʃ/",
    "example": "Brush your teeth twice daily.",
    "example_ar": "اغسل أسنانك بالفرشاة مرتين يومياً.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-23_4",
    "section_id": "sec-23",
    "word": "Shave",
    "meaning": "يحلق",
    "pronunciation": "/ʃeɪv/",
    "example": "He shaved his beard before the interview.",
    "example_ar": "حلق لحيته قبل المقابلة.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-23_5",
    "section_id": "sec-23",
    "word": "Dry",
    "meaning": "يجفف بالمنشفة",
    "pronunciation": "/draɪ/",
    "example": "Dry your hair with the towel.",
    "example_ar": "جفف شعرك بالمنشفة.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-24_1",
    "section_id": "sec-24",
    "word": "Wake up",
    "meaning": "يستيقظ",
    "pronunciation": "/weɪk ʌp/",
    "example": "I usually wake up at sunrise.",
    "example_ar": "أنا عادة ما أستيقظ عند شروق الشمس.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-24_2",
    "section_id": "sec-24",
    "word": "Get dressed",
    "meaning": "يرتدي ملابسه",
    "pronunciation": "/ɡet drest/",
    "example": "He got dressed in ten minutes.",
    "example_ar": "ارتدى ملابسه في عشر دقائق.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-24_3",
    "section_id": "sec-24",
    "word": "Prepare",
    "meaning": "يجهز / يحضر",
    "pronunciation": "/prɪˈper/",
    "example": "She prepares healthy lunchboxes for school.",
    "example_ar": "تجهز علب غداء صحية للمدرسة.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-24_4",
    "section_id": "sec-24",
    "word": "Relax",
    "meaning": "يسترخي / يروق",
    "pronunciation": "/rɪˈlæks/",
    "example": "I like to relax with a podcast in the evening.",
    "example_ar": "أحب الاسترخاء مع بودكاست في المساء.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-24_5",
    "section_id": "sec-24",
    "word": "Fall asleep",
    "meaning": "يستغرق في النوم",
    "pronunciation": "/fɔːl əˈsliːp/",
    "example": "He fell asleep within seconds of lying down.",
    "example_ar": "استغرق في النوم خلال ثوانٍ من استلقائه.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-25_1",
    "section_id": "sec-25",
    "word": "Hire",
    "meaning": "يوظف / يشغل",
    "pronunciation": "/haɪər/",
    "example": "The startup hired three skilled developers.",
    "example_ar": "وظفت الشركة الناشئة ثلاثة مطورين مهرة.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-25_2",
    "section_id": "sec-25",
    "word": "Manage",
    "meaning": "يدير",
    "pronunciation": "/ˈmæn.ɪdʒ/",
    "example": "She manages an international design team.",
    "example_ar": "هي تدير فريق تصميم دولي.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-25_3",
    "section_id": "sec-25",
    "word": "Apply",
    "meaning": "يقدم على وظيفة",
    "pronunciation": "/əˈplaɪ/",
    "example": "I applied for the marketing director role.",
    "example_ar": "قدمت على وظيفة مدير التسويق.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-25_4",
    "section_id": "sec-25",
    "word": "Resign",
    "meaning": "يستقيل",
    "pronunciation": "/rɪˈzaɪn/",
    "example": "He resigned to start his own venture.",
    "example_ar": "استقال ليبدأ مشروعه الخاص.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-25_5",
    "section_id": "sec-25",
    "word": "Promote",
    "meaning": "يرقي في المنصب",
    "pronunciation": "/prəˈmoʊt/",
    "example": "The company promoted her to vice president.",
    "example_ar": "رقت الشركة رتبتها إلى نائب رئيس.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-25_6",
    "section_id": "sec-25",
    "word": "Delegate",
    "meaning": "يفوض مهام",
    "pronunciation": "/ˈdel.ə.ɡeɪt/",
    "example": "Effective leaders delegate routine tasks.",
    "example_ar": "القادة الفعالون يفوضون المهام الروتينية.",
    "part_of_speech": "Verb",
    "difficulty": "advanced",
    "related_words": []
  },
  {
    "id": "w_verb_sec-25_7",
    "section_id": "sec-25",
    "word": "Negotiate",
    "meaning": "يتفاوض على راتب / عقد",
    "pronunciation": "/nəˈɡoʊ.ʃi.eɪt/",
    "example": "Always negotiate your contract terms.",
    "example_ar": "تفاوض دائماً على بنود عقدك.",
    "part_of_speech": "Verb",
    "difficulty": "advanced",
    "related_words": []
  },
  {
    "id": "w_verb_sec-36_1",
    "section_id": "sec-36",
    "word": "Order",
    "meaning": "يطلب طعام",
    "pronunciation": "/ˈɔːr.dər/",
    "example": "Are you ready to order dinner?",
    "example_ar": "هل أنتم مستعدون لطلب العشاء؟",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-36_2",
    "section_id": "sec-36",
    "word": "Taste",
    "meaning": "يتذوق",
    "pronunciation": "/teɪst/",
    "example": "Taste the sauce to see if it needs salt.",
    "example_ar": "تذوق الصلصة لترى إن كانت تحتاج ملحاً.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-36_3",
    "section_id": "sec-36",
    "word": "Serve",
    "meaning": "يقدم الطعام للزبائن",
    "pronunciation": "/sɜːrv/",
    "example": "The waiter served the soup piping hot.",
    "example_ar": "قدم النادل الشوربة ساخنة جداً.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-36_4",
    "section_id": "sec-36",
    "word": "Chew",
    "meaning": "يمضغ",
    "pronunciation": "/tʃuː/",
    "example": "Chew your food slowly for good digestion.",
    "example_ar": "امضغ طعامك ببطء من أجل هضم جيد.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-36_5",
    "section_id": "sec-36",
    "word": "Recommend",
    "meaning": "يوصي / يرشح طبق",
    "pronunciation": "/ˌrek.əˈmend/",
    "example": "The chef recommended the grilled salmon.",
    "example_ar": "أوصى الشيف بالسلمون المشوي.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-36_6",
    "section_id": "sec-36",
    "word": "Spill",
    "meaning": "يسكب بدون قصد",
    "pronunciation": "/spɪl/",
    "example": "He accidentally spilled sauce on his shirt.",
    "example_ar": "سكب الصلصة بالخطأ على قميصه.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-36_7",
    "section_id": "sec-36",
    "word": "Cater",
    "meaning": "يجهز طعام لمناسبة",
    "pronunciation": "/ˈkeɪ.tər/",
    "example": "They catered our graduation ceremony.",
    "example_ar": "قاموا بتجهيز الطعام لحفل تخرجنا.",
    "part_of_speech": "Verb",
    "difficulty": "advanced",
    "related_words": []
  },
  {
    "id": "w_verb_sec-39_1",
    "section_id": "sec-39",
    "word": "Sip",
    "meaning": "يرتشف رشفة",
    "pronunciation": "/sɪp/",
    "example": "She sipped her hot green tea slowly.",
    "example_ar": "ارتشفت الشاي الأخضر الساخن ببطء.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-39_2",
    "section_id": "sec-39",
    "word": "Brew",
    "meaning": "يحضر / يخمر (شاي أو قهوة)",
    "pronunciation": "/bruː/",
    "example": "He brews fresh espresso every morning.",
    "example_ar": "يحضر قهوة إسبريسو طازجة كل صباح.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-39_3",
    "section_id": "sec-39",
    "word": "Gulp",
    "meaning": "يتجرع / يبلع جرعة كبيرة",
    "pronunciation": "/ɡʌlp/",
    "example": "He gulped down the cold water after running.",
    "example_ar": "تجرع الماء البارد بعد الجري.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-39_4",
    "section_id": "sec-39",
    "word": "Pour",
    "meaning": "يصب في الكوب",
    "pronunciation": "/pɔːr/",
    "example": "Would you like me to pour you some orange juice?",
    "example_ar": "هل تود أن أصب لك بعض عصير البرتقال؟",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-39_5",
    "section_id": "sec-39",
    "word": "Shake",
    "meaning": "يرج المشروب",
    "pronunciation": "/ʃeɪk/",
    "example": "Shake the bottle well before opening.",
    "example_ar": "رج الزجاجة جيداً قبل الفتح.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-41_1",
    "section_id": "sec-41",
    "word": "Scrub",
    "meaning": "يفرك / يدعك بشدة",
    "pronunciation": "/skrʌb/",
    "example": "He scrubbed the stubborn stain off the floor.",
    "example_ar": "فرك البقعة العنيدة من الأرضية.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-41_2",
    "section_id": "sec-41",
    "word": "Wipe",
    "meaning": "يمسح",
    "pronunciation": "/waɪp/",
    "example": "Wipe the table with a damp cloth.",
    "example_ar": "امسح الطاولة بقطعة قماش مبللة.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-41_3",
    "section_id": "sec-41",
    "word": "Mop",
    "meaning": "يمسح بالممسحة",
    "pronunciation": "/mɑːp/",
    "example": "She mopped the kitchen tiles sparkling clean.",
    "example_ar": "مسحت بلاط المطبخ بالممسحة حتى أصبح يلمع.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-41_4",
    "section_id": "sec-41",
    "word": "Vacuum",
    "meaning": "يكنس بالمكنسة الكهربائية",
    "pronunciation": "/ˈvæk.juːm/",
    "example": "Vacuum the carpets twice a week.",
    "example_ar": "اكنس السجاد بالمكنسة الكهربائية مرتين أسبوعياً.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-41_5",
    "section_id": "sec-41",
    "word": "Disinfect",
    "meaning": "يطهر / يعقم",
    "pronunciation": "/ˌdɪs.ɪnˈfekt/",
    "example": "Disinfect all high-touch surfaces.",
    "example_ar": "عقم جميع الأسطح كثيرة اللمس.",
    "part_of_speech": "Verb",
    "difficulty": "advanced",
    "related_words": []
  },
  {
    "id": "w_verb_sec-41_6",
    "section_id": "sec-41",
    "word": "Dust",
    "meaning": "ينفض الغبار",
    "pronunciation": "/dʌst/",
    "example": "Dust the bookshelf before wiping it.",
    "example_ar": "انفض الغبار عن رف الكتب قبل مسحه.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-44_1",
    "section_id": "sec-44",
    "word": "Teach",
    "meaning": "يعلم / يدرس",
    "pronunciation": "/tiːtʃ/",
    "example": "She teaches high school biology.",
    "example_ar": "هي تدرس مادة الأحياء للمرحلة الثانوية.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-44_2",
    "section_id": "sec-44",
    "word": "Study",
    "meaning": "يذاكر",
    "pronunciation": "/ˈstʌd.i/",
    "example": "Students study hard for the final exam.",
    "example_ar": "يذاكر الطلاب بجد للامتحان النهائي.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-44_3",
    "section_id": "sec-44",
    "word": "Attend",
    "meaning": "يحضر في الفصل",
    "pronunciation": "/əˈtend/",
    "example": "All pupils must attend morning assembly.",
    "example_ar": "يجب على جميع التلاميذ حضور طابور الصباح.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-44_4",
    "section_id": "sec-44",
    "word": "Memorize",
    "meaning": "يحفظ عن ظهر قلب",
    "pronunciation": "/ˈmem.ə.raɪz/",
    "example": "We memorized the poem for class.",
    "example_ar": "حفظنا القصيدة عن ظهر قلب للفصل.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-44_5",
    "section_id": "sec-44",
    "word": "Explain",
    "meaning": "يشرح",
    "pronunciation": "/ɪkˈspleɪn/",
    "example": "The teacher explained the formula step by step.",
    "example_ar": "شرح المعلم المعادلة خطوة بخطوة.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-44_6",
    "section_id": "sec-44",
    "word": "Submit",
    "meaning": "يسلم واجباً أو تقريراً",
    "pronunciation": "/səbˈmɪt/",
    "example": "Remember to submit your essay by midnight.",
    "example_ar": "تذكر أن تسلم مقالك بحلول منتصف الليل.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-46_1",
    "section_id": "sec-46",
    "word": "Add",
    "meaning": "يجمع أرقام",
    "pronunciation": "/æd/",
    "example": "Add five and seven to get twelve.",
    "example_ar": "اجمع خمسة وسبعة لتحصل على اثني عشر.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-46_2",
    "section_id": "sec-46",
    "word": "Subtract",
    "meaning": "يطرح",
    "pronunciation": "/səbˈtrækt/",
    "example": "Subtract three from ten.",
    "example_ar": "اطرح ثلاثة من عشرة.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-46_3",
    "section_id": "sec-46",
    "word": "Multiply",
    "meaning": "يضرب في",
    "pronunciation": "/ˈmʌl.tə.plaɪ/",
    "example": "Multiply four by six.",
    "example_ar": "اضرب أربعة في ستة.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-46_4",
    "section_id": "sec-46",
    "word": "Divide",
    "meaning": "يقسم على",
    "pronunciation": "/dɪˈvaɪd/",
    "example": "Divide twenty by four.",
    "example_ar": "اقسم عشرين على أربعة.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-46_5",
    "section_id": "sec-46",
    "word": "Calculate",
    "meaning": "يحسب",
    "pronunciation": "/ˈkæl.kjə.leɪt/",
    "example": "Calculate the total area of the triangle.",
    "example_ar": "احسب المساحة الكلية للمثلث.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-46_6",
    "section_id": "sec-46",
    "word": "Solve",
    "meaning": "يحل مسألة",
    "pronunciation": "/sɑːlv/",
    "example": "He solved the complex algebra problem.",
    "example_ar": "حل مسألة الجبر المعقدة.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-52_1",
    "section_id": "sec-52",
    "word": "Buy",
    "meaning": "يشتري",
    "pronunciation": "/baɪ/",
    "example": "I want to buy a pair of running shoes.",
    "example_ar": "أريد شراء زوج من أحذية الجري.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-52_2",
    "section_id": "sec-52",
    "word": "Browse",
    "meaning": "يتصفح / يتسوق بالنظر",
    "pronunciation": "/braʊz/",
    "example": "She spent an hour browsing the bookshop.",
    "example_ar": "قضت ساعة تتصفح في متجر الكتب.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-52_3",
    "section_id": "sec-52",
    "word": "Purchase",
    "meaning": "يبتاع / يشتري رسمياً",
    "pronunciation": "/ˈpɜːr.tʃəs/",
    "example": "Retain your receipt for any major purchase.",
    "example_ar": "احتفظ بالإيصال لأي عملية شراء كبيرة.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-52_4",
    "section_id": "sec-52",
    "word": "Discount",
    "meaning": "يخفض السعر",
    "pronunciation": "/ˈdɪs.kaʊnt/",
    "example": "The cashier discounted the damaged item.",
    "example_ar": "خفض أمين الصندوق سعر القطعة المتضررة.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-52_5",
    "section_id": "sec-52",
    "word": "Exchange",
    "meaning": "يستبدل بقطعة أخرى",
    "pronunciation": "/ɪksˈtʃeɪndʒ/",
    "example": "Can I exchange this sweater for a larger size?",
    "example_ar": "هل يمكنني استبدال هذه السترة بمقاس أكبر؟",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-52_6",
    "section_id": "sec-52",
    "word": "Return",
    "meaning": "يرجع السلعة",
    "pronunciation": "/rɪˈtɜːrn/",
    "example": "You can return unworn items within thirty days.",
    "example_ar": "يمكنك إرجاع السلع غير المستعملة خلال ثلاثين يوماً.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-52_7",
    "section_id": "sec-52",
    "word": "Refund",
    "meaning": "يسترد المبلغ المالي",
    "pronunciation": "/ˈriː.fʌnd/",
    "example": "The store refunded the full amount to my card.",
    "example_ar": "استرد المتجر كامل المبلغ إلى بطاقتي.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-52_8",
    "section_id": "sec-52",
    "word": "Checkout",
    "meaning": "يحاسب عند الصندوق",
    "pronunciation": "/ˈtʃek.aʊt/",
    "example": "Proceed to register three to checkout.",
    "example_ar": "توجه إلى الصندوق رقم ثلاثة للمحاسبة.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-56_1",
    "section_id": "sec-56",
    "word": "Book",
    "meaning": "يحجز غرفة",
    "pronunciation": "/bʊk/",
    "example": "We booked a sea-view room online.",
    "example_ar": "حجزنا غرفة مطلة على البحر عبر الإنترنت.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-56_2",
    "section_id": "sec-56",
    "word": "Check in",
    "meaning": "يسجل وصول الفندق",
    "pronunciation": "/tʃek ɪn/",
    "example": "Hotel guests can check in after 3 PM.",
    "example_ar": "يمكن لضيوف الفندق تسجيل الوصول بعد الثالثة عصراً.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-56_3",
    "section_id": "sec-56",
    "word": "Check out",
    "meaning": "يسجل مغادرة الفندق",
    "pronunciation": "/tʃek aʊt/",
    "example": "Please settle your bill before you check out.",
    "example_ar": "يرجى تسوية فاتورتك قبل تسجيل المغادرة.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-56_4",
    "section_id": "sec-56",
    "word": "Request",
    "meaning": "يطلب خدمة أو شيئاً",
    "pronunciation": "/rɪˈkwest/",
    "example": "I requested extra pillows from reception.",
    "example_ar": "طلبت وسائد إضافية من الاستقبال.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-56_5",
    "section_id": "sec-56",
    "word": "Cancel",
    "meaning": "يلغي الحجز",
    "pronunciation": "/ˈkæn.səl/",
    "example": "You can cancel free of charge until noon.",
    "example_ar": "يمكنك الإلغاء مجاناً حتى الظهيرة.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-56_6",
    "section_id": "sec-56",
    "word": "Unpack",
    "meaning": "يفرغ حقائب السفر",
    "pronunciation": "/ʌnˈpæk/",
    "example": "Unpack your suitcase and place clothes in the wardrobe.",
    "example_ar": "أفرغ حقيبتك وضع الملابس في خزانة الملابس.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-56_7",
    "section_id": "sec-56",
    "word": "Tip",
    "meaning": "يعطي إكرامية / بقشيش",
    "pronunciation": "/tɪp/",
    "example": "He tipped the porter for carrying his luggage.",
    "example_ar": "أعطى الحمال إكرامية لحمله الأمتعة.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-57_1",
    "section_id": "sec-57",
    "word": "Invest",
    "meaning": "يستثمر أموالاً",
    "pronunciation": "/ɪnˈvest/",
    "example": "They invested heavily in renewable energy.",
    "example_ar": "استثمروا بكثافة في الطاقة المتجددة.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-57_2",
    "section_id": "sec-57",
    "word": "Profit",
    "meaning": "يربح / يستفيد",
    "pronunciation": "/ˈprɑː.fɪt/",
    "example": "The company profited from overseas expansion.",
    "example_ar": "ربحت الشركة من التوسع الخارجي.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-57_3",
    "section_id": "sec-57",
    "word": "Pitch",
    "meaning": "يقدم عرض فكرة استثمارية",
    "pronunciation": "/pɪtʃ/",
    "example": "The founders pitched their concept to venture capitalists.",
    "example_ar": "قدم المؤسسون فكرتهم لمستثمري رأس المال المخاطر.",
    "part_of_speech": "Verb",
    "difficulty": "advanced",
    "related_words": []
  },
  {
    "id": "w_verb_sec-57_4",
    "section_id": "sec-57",
    "word": "Invoice",
    "meaning": "يصدر فاتورة تجارية",
    "pronunciation": "/ˈɪn.vɔɪs/",
    "example": "We will invoice your company at month-end.",
    "example_ar": "سنصدر فاتورة لشركتكم في نهاية الشهر.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-57_5",
    "section_id": "sec-57",
    "word": "Schedule",
    "meaning": "يجدول موعداً",
    "pronunciation": "/ˈskedʒ.uːl/",
    "example": "Let us schedule a conference call tomorrow.",
    "example_ar": "دعنا نحدد موعداً لمكالمة مؤتمرية غداً.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-57_6",
    "section_id": "sec-57",
    "word": "Negotiate",
    "meaning": "يتفاوض على صفقة",
    "pronunciation": "/nəˈɡoʊ.ʃi.eɪt/",
    "example": "Both sides negotiated a fair partnership agreement.",
    "example_ar": "تفاوض الجانبان على اتفاقية شراكة عادلة.",
    "part_of_speech": "Verb",
    "difficulty": "advanced",
    "related_words": []
  },
  {
    "id": "w_verb_sec-58_1",
    "section_id": "sec-58",
    "word": "Install",
    "meaning": "يثبت برنامجاً",
    "pronunciation": "/ɪnˈstɔːl/",
    "example": "Install the latest security updates now.",
    "example_ar": "ثبت آخر التحديثات الأمنية الآن.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-58_2",
    "section_id": "sec-58",
    "word": "Download",
    "meaning": "يحمل من الإنترنت",
    "pronunciation": "/ˈdaʊn.loʊd/",
    "example": "Download the installation package directly.",
    "example_ar": "حمل حزمة التثبيت مباشرة.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-58_3",
    "section_id": "sec-58",
    "word": "Reboot",
    "meaning": "يعيد تشغيل الجهاز",
    "pronunciation": "/riːˈbuːt/",
    "example": "Reboot your computer after installing drivers.",
    "example_ar": "أعد تشغيل حاسوبك بعد تثبيت برامج التشغيل.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-58_4",
    "section_id": "sec-58",
    "word": "Connect",
    "meaning": "يتصل بشبكة",
    "pronunciation": "/kəˈnekt/",
    "example": "Connect your laptop to the secure Wi-Fi.",
    "example_ar": "صل جهازك المحمول بشبكة الواي فاي الآمنة.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-58_5",
    "section_id": "sec-58",
    "word": "Backup",
    "meaning": "ينسخ احتياطياً",
    "pronunciation": "/ˈbæk.ʌp/",
    "example": "Always backup your essential files weekly.",
    "example_ar": "انسخ ملفاتك الأساسية احتياطياً أسبوعياً.",
    "part_of_speech": "Verb",
    "difficulty": "intermediate",
    "related_words": []
  },
  {
    "id": "w_verb_sec-58_6",
    "section_id": "sec-58",
    "word": "Crash",
    "meaning": "يتعطل فجأة (برنامج)",
    "pronunciation": "/kræʃ/",
    "example": "The browser crashed while loading tabs.",
    "example_ar": "تعطل المتصفح فجأة أثناء تحميل علامات التبويب.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  },
  {
    "id": "w_verb_sec-58_7",
    "section_id": "sec-58",
    "word": "Browse",
    "meaning": "يتصفح مواقع",
    "pronunciation": "/braʊz/",
    "example": "She browses technology blogs every morning.",
    "example_ar": "تتصفح مدونات التكنولوجيا كل صباح.",
    "part_of_speech": "Verb",
    "difficulty": "beginner",
    "related_words": []
  }
];

export const SEED_QUESTIONS: Question[] = [
  {
    "id": "q_sec-2_1",
    "section_id": "sec-2",
    "type": "multiple_choice",
    "question": "What is the Arabic meaning of \"New\"?",
    "question_ar": "ما هو المعنى العربي لكلمة \"New\"؟",
    "options": [
      "جديد",
      "منخفض",
      "متأخر",
      "عالي"
    ],
    "correct_answer": "جديد",
    "explanation": "\"New\" translates to \"جديد\"."
  },
  {
    "id": "q_sec-2_2",
    "section_id": "sec-2",
    "type": "listening",
    "question": "Listen and select the matching English word:",
    "question_ar": "استمع واختر الكلمة الإنجليزية المطابقة:",
    "audio_prompt": "Low",
    "options": [
      "High",
      "Low",
      "Late",
      "Fine"
    ],
    "correct_answer": "Low",
    "explanation": "The audio pronounced \"Low\"."
  },
  {
    "id": "q_sec-2_3",
    "section_id": "sec-2",
    "type": "matching",
    "question": "Match each English term with its Arabic definition:",
    "question_ar": "طابق كل كلمة إنجليزية بمعناها العربي:",
    "correct_answer": "MATCH_COMPLETED",
    "matching_pairs": [
      {
        "en": "New",
        "ar": "جديد"
      },
      {
        "en": "Low",
        "ar": "منخفض"
      },
      {
        "en": "High",
        "ar": "عالي"
      },
      {
        "en": "Late",
        "ar": "متأخر"
      }
    ],
    "explanation": "Successfully matched all vocabulary pairs."
  },
  {
    "id": "q_sec-2_4",
    "section_id": "sec-2",
    "type": "fill_in_blank",
    "question": "Complete the sentence:",
    "question_ar": "أكمل الجملة بالكلمة المناسبة:",
    "blank_sentence": "This item is very ___ (عالي).",
    "options": [
      "Fine",
      "Clear",
      "Late",
      "High"
    ],
    "correct_answer": "High",
    "explanation": "The right word is \"High\"."
  },
  {
    "id": "q_sec-2_5",
    "section_id": "sec-2",
    "type": "situation",
    "question": "In daily conversation, how do you express \"متأخر\"?",
    "question_ar": "في المحادثة اليومية، كيف تعبر عن \"متأخر\"؟",
    "options": [
      "High",
      "Low",
      "New",
      "Late"
    ],
    "correct_answer": "Late",
    "explanation": "\"Late\" is used to express \"متأخر\"."
  },
  {
    "id": "q_sec-3_1",
    "section_id": "sec-3",
    "type": "multiple_choice",
    "question": "What is the Arabic meaning of \"Nicely\"?",
    "question_ar": "ما هو المعنى العربي لكلمة \"Nicely\"؟",
    "options": [
      "جيداً",
      "بإهمال",
      "بعناية",
      "بلطف"
    ],
    "correct_answer": "بلطف",
    "explanation": "\"Nicely\" translates to \"بلطف\"."
  },
  {
    "id": "q_sec-3_2",
    "section_id": "sec-3",
    "type": "listening",
    "question": "Listen and select the matching English word:",
    "question_ar": "استمع واختر الكلمة الإنجليزية المطابقة:",
    "audio_prompt": "Well",
    "options": [
      "Carelessly",
      "Carefully",
      "Easily",
      "Well"
    ],
    "correct_answer": "Well",
    "explanation": "The audio pronounced \"Well\"."
  },
  {
    "id": "q_sec-3_3",
    "section_id": "sec-3",
    "type": "matching",
    "question": "Match each English term with its Arabic definition:",
    "question_ar": "طابق كل كلمة إنجليزية بمعناها العربي:",
    "correct_answer": "MATCH_COMPLETED",
    "matching_pairs": [
      {
        "en": "Nicely",
        "ar": "بلطف"
      },
      {
        "en": "Well",
        "ar": "جيداً"
      },
      {
        "en": "Carefully",
        "ar": "بعناية"
      },
      {
        "en": "Carelessly",
        "ar": "بإهمال"
      }
    ],
    "explanation": "Successfully matched all vocabulary pairs."
  },
  {
    "id": "q_sec-3_4",
    "section_id": "sec-3",
    "type": "fill_in_blank",
    "question": "Complete the sentence:",
    "question_ar": "أكمل الجملة بالكلمة المناسبة:",
    "blank_sentence": "This item is very ___ (بعناية).",
    "options": [
      "Quickly",
      "Easily",
      "Carelessly",
      "Carefully"
    ],
    "correct_answer": "Carefully",
    "explanation": "The right word is \"Carefully\"."
  },
  {
    "id": "q_sec-3_5",
    "section_id": "sec-3",
    "type": "situation",
    "question": "In daily conversation, how do you express \"بإهمال\"?",
    "question_ar": "في المحادثة اليومية، كيف تعبر عن \"بإهمال\"؟",
    "options": [
      "Carefully",
      "Carelessly",
      "Nicely",
      "Well"
    ],
    "correct_answer": "Carelessly",
    "explanation": "\"Carelessly\" is used to express \"بإهمال\"."
  },
  {
    "id": "q_sec-4_1",
    "section_id": "sec-4",
    "type": "multiple_choice",
    "question": "What is the Arabic meaning of \"Father / Dad\"?",
    "question_ar": "ما هو المعنى العربي لكلمة \"Father / Dad\"؟",
    "options": [
      "أم",
      "أب",
      "أخت",
      "أخ"
    ],
    "correct_answer": "أب",
    "explanation": "\"Father / Dad\" translates to \"أب\"."
  },
  {
    "id": "q_sec-4_2",
    "section_id": "sec-4",
    "type": "listening",
    "question": "Listen and select the matching English word:",
    "question_ar": "استمع واختر الكلمة الإنجليزية المطابقة:",
    "audio_prompt": "Mother",
    "options": [
      "Brother",
      "Mother",
      "Son",
      "Sister"
    ],
    "correct_answer": "Mother",
    "explanation": "The audio pronounced \"Mother\"."
  },
  {
    "id": "q_sec-4_3",
    "section_id": "sec-4",
    "type": "matching",
    "question": "Match each English term with its Arabic definition:",
    "question_ar": "طابق كل كلمة إنجليزية بمعناها العربي:",
    "correct_answer": "MATCH_COMPLETED",
    "matching_pairs": [
      {
        "en": "Father",
        "ar": "أب"
      },
      {
        "en": "Mother",
        "ar": "أم"
      },
      {
        "en": "Brother",
        "ar": "أخ"
      },
      {
        "en": "Sister",
        "ar": "أخت"
      }
    ],
    "explanation": "Successfully matched all vocabulary pairs."
  },
  {
    "id": "q_sec-4_4",
    "section_id": "sec-4",
    "type": "fill_in_blank",
    "question": "Complete the sentence:",
    "question_ar": "أكمل الجملة بالكلمة المناسبة:",
    "blank_sentence": "This item is very ___ (أخ).",
    "options": [
      "Daughter",
      "Son",
      "Sister",
      "Brother"
    ],
    "correct_answer": "Brother",
    "explanation": "The right word is \"Brother\"."
  },
  {
    "id": "q_sec-4_5",
    "section_id": "sec-4",
    "type": "situation",
    "question": "In daily conversation, how do you express \"أخت\"?",
    "question_ar": "في المحادثة اليومية، كيف تعبر عن \"أخت\"؟",
    "options": [
      "Father / Dad",
      "Brother",
      "Sister",
      "Mother / Mom"
    ],
    "correct_answer": "Sister",
    "explanation": "\"Sister\" is used to express \"أخت\"."
  },
  {
    "id": "q_sec-5_1",
    "section_id": "sec-5",
    "type": "multiple_choice",
    "question": "What is the Arabic meaning of \"Marriage\"?",
    "question_ar": "ما هو المعنى العربي لكلمة \"Marriage\"؟",
    "options": [
      "حفل الزفاف",
      "الجواز",
      "حفلة",
      "قاعة الزفاف"
    ],
    "correct_answer": "الجواز",
    "explanation": "\"Marriage\" translates to \"الجواز\"."
  },
  {
    "id": "q_sec-5_2",
    "section_id": "sec-5",
    "type": "listening",
    "question": "Listen and select the matching English word:",
    "question_ar": "استمع واختر الكلمة الإنجليزية المطابقة:",
    "audio_prompt": "Wedding",
    "options": [
      "Wedding",
      "Party",
      "Bride",
      "Wedding Hall"
    ],
    "correct_answer": "Wedding",
    "explanation": "The audio pronounced \"Wedding\"."
  },
  {
    "id": "q_sec-5_3",
    "section_id": "sec-5",
    "type": "matching",
    "question": "Match each English term with its Arabic definition:",
    "question_ar": "طابق كل كلمة إنجليزية بمعناها العربي:",
    "correct_answer": "MATCH_COMPLETED",
    "matching_pairs": [
      {
        "en": "Marriage",
        "ar": "الجواز"
      },
      {
        "en": "Wedding",
        "ar": "حفل الزفاف"
      },
      {
        "en": "Wedding Hall",
        "ar": "قاعة الزفاف"
      },
      {
        "en": "Party",
        "ar": "حفلة"
      }
    ],
    "explanation": "Successfully matched all vocabulary pairs."
  },
  {
    "id": "q_sec-5_4",
    "section_id": "sec-5",
    "type": "fill_in_blank",
    "question": "Complete the sentence:",
    "question_ar": "أكمل الجملة بالكلمة المناسبة:",
    "blank_sentence": "This item is very ___ (قاعة الزفاف).",
    "options": [
      "Wedding Hall",
      "Groom",
      "Party",
      "Bride"
    ],
    "correct_answer": "Wedding Hall",
    "explanation": "The right word is \"Wedding Hall\"."
  },
  {
    "id": "q_sec-5_5",
    "section_id": "sec-5",
    "type": "situation",
    "question": "In daily conversation, how do you express \"حفلة\"?",
    "question_ar": "في المحادثة اليومية، كيف تعبر عن \"حفلة\"؟",
    "options": [
      "Marriage",
      "Wedding Hall",
      "Wedding",
      "Party"
    ],
    "correct_answer": "Party",
    "explanation": "\"Party\" is used to express \"حفلة\"."
  },
  {
    "id": "q_sec-6_1",
    "section_id": "sec-6",
    "type": "multiple_choice",
    "question": "What is the Arabic meaning of \"Face\"?",
    "question_ar": "ما هو المعنى العربي لكلمة \"Face\"؟",
    "options": [
      "وجه",
      "رأس",
      "ذراع",
      "رقبة"
    ],
    "correct_answer": "وجه",
    "explanation": "\"Face\" translates to \"وجه\"."
  },
  {
    "id": "q_sec-6_2",
    "section_id": "sec-6",
    "type": "listening",
    "question": "Listen and select the matching English word:",
    "question_ar": "استمع واختر الكلمة الإنجليزية المطابقة:",
    "audio_prompt": "Head",
    "options": [
      "Neck",
      "Arm",
      "Head",
      "Shoulder"
    ],
    "correct_answer": "Head",
    "explanation": "The audio pronounced \"Head\"."
  },
  {
    "id": "q_sec-6_3",
    "section_id": "sec-6",
    "type": "matching",
    "question": "Match each English term with its Arabic definition:",
    "question_ar": "طابق كل كلمة إنجليزية بمعناها العربي:",
    "correct_answer": "MATCH_COMPLETED",
    "matching_pairs": [
      {
        "en": "Face",
        "ar": "وجه"
      },
      {
        "en": "Head",
        "ar": "رأس"
      },
      {
        "en": "Arm",
        "ar": "ذراع"
      },
      {
        "en": "Neck",
        "ar": "رقبة"
      }
    ],
    "explanation": "Successfully matched all vocabulary pairs."
  },
  {
    "id": "q_sec-6_4",
    "section_id": "sec-6",
    "type": "fill_in_blank",
    "question": "Complete the sentence:",
    "question_ar": "أكمل الجملة بالكلمة المناسبة:",
    "blank_sentence": "This item is very ___ (ذراع).",
    "options": [
      "Chest",
      "Shoulder",
      "Neck",
      "Arm"
    ],
    "correct_answer": "Arm",
    "explanation": "The right word is \"Arm\"."
  },
  {
    "id": "q_sec-6_5",
    "section_id": "sec-6",
    "type": "situation",
    "question": "In daily conversation, how do you express \"رقبة\"?",
    "question_ar": "في المحادثة اليومية، كيف تعبر عن \"رقبة\"؟",
    "options": [
      "Neck",
      "Face",
      "Head",
      "Arm"
    ],
    "correct_answer": "Neck",
    "explanation": "\"Neck\" is used to express \"رقبة\"."
  },
  {
    "id": "q_sec-7_1",
    "section_id": "sec-7",
    "type": "multiple_choice",
    "question": "What is the Arabic meaning of \"Face\"?",
    "question_ar": "ما هو المعنى العربي لكلمة \"Face\"؟",
    "options": [
      "رموش",
      "حواجب",
      "وجه",
      "شعر"
    ],
    "correct_answer": "وجه",
    "explanation": "\"Face\" translates to \"وجه\"."
  },
  {
    "id": "q_sec-7_2",
    "section_id": "sec-7",
    "type": "listening",
    "question": "Listen and select the matching English word:",
    "question_ar": "استمع واختر الكلمة الإنجليزية المطابقة:",
    "audio_prompt": "Eyebrows",
    "options": [
      "Eyelashes",
      "Hair",
      "Head",
      "Eyebrows"
    ],
    "correct_answer": "Eyebrows",
    "explanation": "The audio pronounced \"Eyebrows\"."
  },
  {
    "id": "q_sec-7_3",
    "section_id": "sec-7",
    "type": "matching",
    "question": "Match each English term with its Arabic definition:",
    "question_ar": "طابق كل كلمة إنجليزية بمعناها العربي:",
    "correct_answer": "MATCH_COMPLETED",
    "matching_pairs": [
      {
        "en": "Face",
        "ar": "وجه"
      },
      {
        "en": "Eyebrows",
        "ar": "حواجب"
      },
      {
        "en": "Hair",
        "ar": "شعر"
      },
      {
        "en": "Eyelashes",
        "ar": "رموش"
      }
    ],
    "explanation": "Successfully matched all vocabulary pairs."
  },
  {
    "id": "q_sec-7_4",
    "section_id": "sec-7",
    "type": "fill_in_blank",
    "question": "Complete the sentence:",
    "question_ar": "أكمل الجملة بالكلمة المناسبة:",
    "blank_sentence": "This item is very ___ (شعر).",
    "options": [
      "Hair",
      "Eyelashes",
      "Head",
      "Eyelid"
    ],
    "correct_answer": "Hair",
    "explanation": "The right word is \"Hair\"."
  },
  {
    "id": "q_sec-7_5",
    "section_id": "sec-7",
    "type": "situation",
    "question": "In daily conversation, how do you express \"رموش\"?",
    "question_ar": "في المحادثة اليومية، كيف تعبر عن \"رموش\"؟",
    "options": [
      "Eyelashes",
      "Face",
      "Eyebrows",
      "Hair"
    ],
    "correct_answer": "Eyelashes",
    "explanation": "\"Eyelashes\" is used to express \"رموش\"."
  },
  {
    "id": "q_sec-8_1",
    "section_id": "sec-8",
    "type": "multiple_choice",
    "question": "What is the Arabic meaning of \"Hand\"?",
    "question_ar": "ما هو المعنى العربي لكلمة \"Hand\"؟",
    "options": [
      "إصبع",
      "يد",
      "البنصر",
      "الوسطى"
    ],
    "correct_answer": "يد",
    "explanation": "\"Hand\" translates to \"يد\"."
  },
  {
    "id": "q_sec-8_2",
    "section_id": "sec-8",
    "type": "listening",
    "question": "Listen and select the matching English word:",
    "question_ar": "استمع واختر الكلمة الإنجليزية المطابقة:",
    "audio_prompt": "Finger",
    "options": [
      "Ring",
      "Index",
      "Middle",
      "Finger"
    ],
    "correct_answer": "Finger",
    "explanation": "The audio pronounced \"Finger\"."
  },
  {
    "id": "q_sec-8_3",
    "section_id": "sec-8",
    "type": "matching",
    "question": "Match each English term with its Arabic definition:",
    "question_ar": "طابق كل كلمة إنجليزية بمعناها العربي:",
    "correct_answer": "MATCH_COMPLETED",
    "matching_pairs": [
      {
        "en": "Hand",
        "ar": "يد"
      },
      {
        "en": "Finger",
        "ar": "إصبع"
      },
      {
        "en": "Middle",
        "ar": "الوسطى"
      },
      {
        "en": "Ring",
        "ar": "البنصر"
      }
    ],
    "explanation": "Successfully matched all vocabulary pairs."
  },
  {
    "id": "q_sec-8_4",
    "section_id": "sec-8",
    "type": "fill_in_blank",
    "question": "Complete the sentence:",
    "question_ar": "أكمل الجملة بالكلمة المناسبة:",
    "blank_sentence": "This item is very ___ (الوسطى).",
    "options": [
      "Middle",
      "Ring",
      "Index",
      "Thumb"
    ],
    "correct_answer": "Middle",
    "explanation": "The right word is \"Middle\"."
  },
  {
    "id": "q_sec-8_5",
    "section_id": "sec-8",
    "type": "situation",
    "question": "In daily conversation, how do you express \"البنصر\"?",
    "question_ar": "في المحادثة اليومية، كيف تعبر عن \"البنصر\"؟",
    "options": [
      "Middle",
      "Finger",
      "Ring",
      "Hand"
    ],
    "correct_answer": "Ring",
    "explanation": "\"Ring\" is used to express \"البنصر\"."
  },
  {
    "id": "q_sec-9_1",
    "section_id": "sec-9",
    "type": "multiple_choice",
    "question": "What is the Arabic meaning of \"Acne\"?",
    "question_ar": "ما هو المعنى العربي لكلمة \"Acne\"؟",
    "options": [
      "التهاب المرارة",
      "حب الشباب",
      "التهاب البنكرياس",
      "سرطان الدم"
    ],
    "correct_answer": "حب الشباب",
    "explanation": "\"Acne\" translates to \"حب الشباب\"."
  },
  {
    "id": "q_sec-9_2",
    "section_id": "sec-9",
    "type": "listening",
    "question": "Listen and select the matching English word:",
    "question_ar": "استمع واختر الكلمة الإنجليزية المطابقة:",
    "audio_prompt": "Cholecystitis",
    "options": [
      "Cholecystitis",
      "Leukemia",
      "Pancreatitis",
      "Liver Diseases"
    ],
    "correct_answer": "Cholecystitis",
    "explanation": "The audio pronounced \"Cholecystitis\"."
  },
  {
    "id": "q_sec-9_3",
    "section_id": "sec-9",
    "type": "matching",
    "question": "Match each English term with its Arabic definition:",
    "question_ar": "طابق كل كلمة إنجليزية بمعناها العربي:",
    "correct_answer": "MATCH_COMPLETED",
    "matching_pairs": [
      {
        "en": "Acne",
        "ar": "حب الشباب"
      },
      {
        "en": "Cholecystitis",
        "ar": "التهاب المرارة"
      },
      {
        "en": "Leukemia",
        "ar": "سرطان الدم"
      },
      {
        "en": "Pancreatitis",
        "ar": "التهاب البنكرياس"
      }
    ],
    "explanation": "Successfully matched all vocabulary pairs."
  },
  {
    "id": "q_sec-9_4",
    "section_id": "sec-9",
    "type": "fill_in_blank",
    "question": "Complete the sentence:",
    "question_ar": "أكمل الجملة بالكلمة المناسبة:",
    "blank_sentence": "This item is very ___ (سرطان الدم).",
    "options": [
      "Leukemia",
      "Liver Failure",
      "Pancreatitis",
      "Liver Diseases"
    ],
    "correct_answer": "Leukemia",
    "explanation": "The right word is \"Leukemia\"."
  },
  {
    "id": "q_sec-9_5",
    "section_id": "sec-9",
    "type": "situation",
    "question": "In daily conversation, how do you express \"التهاب البنكرياس\"?",
    "question_ar": "في المحادثة اليومية، كيف تعبر عن \"التهاب البنكرياس\"؟",
    "options": [
      "Leukemia",
      "Acne",
      "Cholecystitis",
      "Pancreatitis"
    ],
    "correct_answer": "Pancreatitis",
    "explanation": "\"Pancreatitis\" is used to express \"التهاب البنكرياس\"."
  },
  {
    "id": "q_sec-10_1",
    "section_id": "sec-10",
    "type": "multiple_choice",
    "question": "What is the Arabic meaning of \"Saturday\"?",
    "question_ar": "ما هو المعنى العربي لكلمة \"Saturday\"؟",
    "options": [
      "السبت",
      "الأحد",
      "الإثنين",
      "الثلاثاء"
    ],
    "correct_answer": "السبت",
    "explanation": "\"Saturday\" translates to \"السبت\"."
  },
  {
    "id": "q_sec-10_2",
    "section_id": "sec-10",
    "type": "listening",
    "question": "Listen and select the matching English word:",
    "question_ar": "استمع واختر الكلمة الإنجليزية المطابقة:",
    "audio_prompt": "Sunday",
    "options": [
      "Wednesday",
      "Monday",
      "Sunday",
      "Tuesday"
    ],
    "correct_answer": "Sunday",
    "explanation": "The audio pronounced \"Sunday\"."
  },
  {
    "id": "q_sec-10_3",
    "section_id": "sec-10",
    "type": "matching",
    "question": "Match each English term with its Arabic definition:",
    "question_ar": "طابق كل كلمة إنجليزية بمعناها العربي:",
    "correct_answer": "MATCH_COMPLETED",
    "matching_pairs": [
      {
        "en": "Saturday",
        "ar": "السبت"
      },
      {
        "en": "Sunday",
        "ar": "الأحد"
      },
      {
        "en": "Monday",
        "ar": "الإثنين"
      },
      {
        "en": "Tuesday",
        "ar": "الثلاثاء"
      }
    ],
    "explanation": "Successfully matched all vocabulary pairs."
  },
  {
    "id": "q_sec-10_4",
    "section_id": "sec-10",
    "type": "fill_in_blank",
    "question": "Complete the sentence:",
    "question_ar": "أكمل الجملة بالكلمة المناسبة:",
    "blank_sentence": "This item is very ___ (الإثنين).",
    "options": [
      "Monday",
      "Thursday",
      "Tuesday",
      "Wednesday"
    ],
    "correct_answer": "Monday",
    "explanation": "The right word is \"Monday\"."
  },
  {
    "id": "q_sec-10_5",
    "section_id": "sec-10",
    "type": "situation",
    "question": "In daily conversation, how do you express \"الثلاثاء\"?",
    "question_ar": "في المحادثة اليومية، كيف تعبر عن \"الثلاثاء\"؟",
    "options": [
      "Monday",
      "Sunday",
      "Saturday",
      "Tuesday"
    ],
    "correct_answer": "Tuesday",
    "explanation": "\"Tuesday\" is used to express \"الثلاثاء\"."
  },
  {
    "id": "q_sec-11_1",
    "section_id": "sec-11",
    "type": "multiple_choice",
    "question": "What is the Arabic meaning of \"Muharram\"?",
    "question_ar": "ما هو المعنى العربي لكلمة \"Muharram\"؟",
    "options": [
      "محرم",
      "ربيع الثاني",
      "صفر",
      "ربيع الأول"
    ],
    "correct_answer": "محرم",
    "explanation": "\"Muharram\" translates to \"محرم\"."
  },
  {
    "id": "q_sec-11_2",
    "section_id": "sec-11",
    "type": "listening",
    "question": "Listen and select the matching English word:",
    "question_ar": "استمع واختر الكلمة الإنجليزية المطابقة:",
    "audio_prompt": "Safar",
    "options": [
      "Jumada al-awwal",
      "Rabi al-Thani",
      "Safar",
      "Rabi al-awwal"
    ],
    "correct_answer": "Safar",
    "explanation": "The audio pronounced \"Safar\"."
  },
  {
    "id": "q_sec-11_3",
    "section_id": "sec-11",
    "type": "matching",
    "question": "Match each English term with its Arabic definition:",
    "question_ar": "طابق كل كلمة إنجليزية بمعناها العربي:",
    "correct_answer": "MATCH_COMPLETED",
    "matching_pairs": [
      {
        "en": "Muharram",
        "ar": "محرم"
      },
      {
        "en": "Safar",
        "ar": "صفر"
      },
      {
        "en": "Rabi al-awwal",
        "ar": "ربيع الأول"
      },
      {
        "en": "Rabi al-Thani",
        "ar": "ربيع الثاني"
      }
    ],
    "explanation": "Successfully matched all vocabulary pairs."
  },
  {
    "id": "q_sec-11_4",
    "section_id": "sec-11",
    "type": "fill_in_blank",
    "question": "Complete the sentence:",
    "question_ar": "أكمل الجملة بالكلمة المناسبة:",
    "blank_sentence": "This item is very ___ (ربيع الأول).",
    "options": [
      "Rabi al-awwal",
      "Rabi al-Thani",
      "Jumada al-Thani",
      "Jumada al-awwal"
    ],
    "correct_answer": "Rabi al-awwal",
    "explanation": "The right word is \"Rabi al-awwal\"."
  },
  {
    "id": "q_sec-11_5",
    "section_id": "sec-11",
    "type": "situation",
    "question": "In daily conversation, how do you express \"ربيع الثاني\"?",
    "question_ar": "في المحادثة اليومية، كيف تعبر عن \"ربيع الثاني\"؟",
    "options": [
      "Rabi al-awwal",
      "Safar",
      "Muharram",
      "Rabi al-Thani"
    ],
    "correct_answer": "Rabi al-Thani",
    "explanation": "\"Rabi al-Thani\" is used to express \"ربيع الثاني\"."
  },
  {
    "id": "q_verb_sec-4_1",
    "section_id": "sec-4",
    "type": "multiple_choice",
    "question": "What does the action verb \"Adopt\" mean?",
    "question_ar": "ما معنى الفعل \"Adopt\"؟",
    "options": [
      "يتبنى",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يتبنى",
    "explanation": "\"Adopt\" means \"يتبنى\". Example: They decided to adopt a child."
  },
  {
    "id": "q_verb_sec-4_2",
    "section_id": "sec-4",
    "type": "multiple_choice",
    "question": "What does the action verb \"Raise\" mean?",
    "question_ar": "ما معنى الفعل \"Raise\"؟",
    "options": [
      "يربي / ينشئ",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يربي / ينشئ",
    "explanation": "\"Raise\" means \"يربي / ينشئ\". Example: Her grandparents helped raise her."
  },
  {
    "id": "q_verb_sec-4_3",
    "section_id": "sec-4",
    "type": "multiple_choice",
    "question": "What does the action verb \"Resemble\" mean?",
    "question_ar": "ما معنى الفعل \"Resemble\"؟",
    "options": [
      "يشبه",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يشبه",
    "explanation": "\"Resemble\" means \"يشبه\". Example: He closely resembles his father."
  },
  {
    "id": "q_verb_sec-4_4",
    "section_id": "sec-4",
    "type": "multiple_choice",
    "question": "What does the action verb \"Inherit\" mean?",
    "question_ar": "ما معنى الفعل \"Inherit\"؟",
    "options": [
      "يرث",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يرث",
    "explanation": "\"Inherit\" means \"يرث\". Example: She will inherit the family house."
  },
  {
    "id": "q_verb_sec-4_5",
    "section_id": "sec-4",
    "type": "multiple_choice",
    "question": "What does the action verb \"Gather\" mean?",
    "question_ar": "ما معنى الفعل \"Gather\"؟",
    "options": [
      "يجتمع / يلتم",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يجتمع / يلتم",
    "explanation": "\"Gather\" means \"يجتمع / يلتم\". Example: The whole family gathers on Fridays."
  },
  {
    "id": "q_verb_sec-4_6",
    "section_id": "sec-4",
    "type": "multiple_choice",
    "question": "What does the action verb \"Nurture\" mean?",
    "question_ar": "ما معنى الفعل \"Nurture\"؟",
    "options": [
      "يرعى / يغذي",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يرعى / يغذي",
    "explanation": "\"Nurture\" means \"يرعى / يغذي\". Example: Parents nurture their children with love."
  },
  {
    "id": "q_verb_sec-4_7",
    "section_id": "sec-4",
    "type": "multiple_choice",
    "question": "What does the action verb \"Support\" mean?",
    "question_ar": "ما معنى الفعل \"Support\"؟",
    "options": [
      "يدعم / يساند",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يدعم / يساند",
    "explanation": "\"Support\" means \"يدعم / يساند\". Example: Family members always support each other."
  },
  {
    "id": "q_verb_sec-4_8",
    "section_id": "sec-4",
    "type": "multiple_choice",
    "question": "What does the action verb \"Comfort\" mean?",
    "question_ar": "ما معنى الفعل \"Comfort\"؟",
    "options": [
      "يواسي / يريح",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يواسي / يريح",
    "explanation": "\"Comfort\" means \"يواسي / يريح\". Example: She comforted her crying brother."
  },
  {
    "id": "q_verb_sec-5_1",
    "section_id": "sec-5",
    "type": "multiple_choice",
    "question": "What does the action verb \"Propose\" mean?",
    "question_ar": "ما معنى الفعل \"Propose\"؟",
    "options": [
      "يطلب يد للزواج",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يطلب يد للزواج",
    "explanation": "\"Propose\" means \"يطلب يد للزواج\". Example: He proposed to her in Paris."
  },
  {
    "id": "q_verb_sec-5_2",
    "section_id": "sec-5",
    "type": "multiple_choice",
    "question": "What does the action verb \"Celebrate\" mean?",
    "question_ar": "ما معنى الفعل \"Celebrate\"؟",
    "options": [
      "يحتفل",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يحتفل",
    "explanation": "\"Celebrate\" means \"يحتفل\". Example: They celebrated their tenth wedding anniversary."
  },
  {
    "id": "q_verb_sec-5_3",
    "section_id": "sec-5",
    "type": "multiple_choice",
    "question": "What does the action verb \"Congratulate\" mean?",
    "question_ar": "ما معنى الفعل \"Congratulate\"؟",
    "options": [
      "يهنئ",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يهنئ",
    "explanation": "\"Congratulate\" means \"يهنئ\". Example: We congratulated the newlyweds."
  },
  {
    "id": "q_verb_sec-5_4",
    "section_id": "sec-5",
    "type": "multiple_choice",
    "question": "What does the action verb \"Commit\" mean?",
    "question_ar": "ما معنى الفعل \"Commit\"؟",
    "options": [
      "يلتزم",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يلتزم",
    "explanation": "\"Commit\" means \"يلتزم\". Example: They committed to building a life together."
  },
  {
    "id": "q_verb_sec-5_5",
    "section_id": "sec-5",
    "type": "multiple_choice",
    "question": "What does the action verb \"Vow\" mean?",
    "question_ar": "ما معنى الفعل \"Vow\"؟",
    "options": [
      "يعاهد / ينذر",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يعاهد / ينذر",
    "explanation": "\"Vow\" means \"يعاهد / ينذر\". Example: They vowed to love and respect each other."
  },
  {
    "id": "q_verb_sec-5_6",
    "section_id": "sec-5",
    "type": "multiple_choice",
    "question": "What does the action verb \"Cherish\" mean?",
    "question_ar": "ما معنى الفعل \"Cherish\"؟",
    "options": [
      "يقدر / يعتز بـ",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يقدر / يعتز بـ",
    "explanation": "\"Cherish\" means \"يقدر / يعتز بـ\". Example: He cherishes every moment with his wife."
  },
  {
    "id": "q_verb_sec-5_7",
    "section_id": "sec-5",
    "type": "multiple_choice",
    "question": "What does the action verb \"Invite\" mean?",
    "question_ar": "ما معنى الفعل \"Invite\"؟",
    "options": [
      "يدعو",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يدعو",
    "explanation": "\"Invite\" means \"يدعو\". Example: We invited two hundred guests to the wedding."
  },
  {
    "id": "q_verb_sec-6_1",
    "section_id": "sec-6",
    "type": "multiple_choice",
    "question": "What does the action verb \"Breathe\" mean?",
    "question_ar": "ما معنى الفعل \"Breathe\"؟",
    "options": [
      "يتنفس",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يتنفس",
    "explanation": "\"Breathe\" means \"يتنفس\". Example: Take a deep breath and breathe slowly."
  },
  {
    "id": "q_verb_sec-6_2",
    "section_id": "sec-6",
    "type": "multiple_choice",
    "question": "What does the action verb \"Pump\" mean?",
    "question_ar": "ما معنى الفعل \"Pump\"؟",
    "options": [
      "يضخ",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يضخ",
    "explanation": "\"Pump\" means \"يضخ\". Example: The heart pumps blood through the body."
  },
  {
    "id": "q_verb_sec-6_3",
    "section_id": "sec-6",
    "type": "multiple_choice",
    "question": "What does the action verb \"Digest\" mean?",
    "question_ar": "ما معنى الفعل \"Digest\"؟",
    "options": [
      "يهضم",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يهضم",
    "explanation": "\"Digest\" means \"يهضم\". Example: The stomach digests food over several hours."
  },
  {
    "id": "q_verb_sec-6_4",
    "section_id": "sec-6",
    "type": "multiple_choice",
    "question": "What does the action verb \"Filter\" mean?",
    "question_ar": "ما معنى الفعل \"Filter\"؟",
    "options": [
      "يصفي / ينقي",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يصفي / ينقي",
    "explanation": "\"Filter\" means \"يصفي / ينقي\". Example: Kidneys filter waste from the bloodstream."
  },
  {
    "id": "q_verb_sec-6_5",
    "section_id": "sec-6",
    "type": "multiple_choice",
    "question": "What does the action verb \"Circulate\" mean?",
    "question_ar": "ما معنى الفعل \"Circulate\"؟",
    "options": [
      "يدور / يسري",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يدور / يسري",
    "explanation": "\"Circulate\" means \"يدور / يسري\". Example: Blood circulates through blood vessels."
  },
  {
    "id": "q_verb_sec-6_6",
    "section_id": "sec-6",
    "type": "multiple_choice",
    "question": "What does the action verb \"Swallow\" mean?",
    "question_ar": "ما معنى الفعل \"Swallow\"؟",
    "options": [
      "يبتلع",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يبتلع",
    "explanation": "\"Swallow\" means \"يبتلع\". Example: Chew your food well before you swallow."
  },
  {
    "id": "q_verb_sec-9_1",
    "section_id": "sec-9",
    "type": "multiple_choice",
    "question": "What does the action verb \"Examine\" mean?",
    "question_ar": "ما معنى الفعل \"Examine\"؟",
    "options": [
      "يفحص طبياً",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يفحص طبياً",
    "explanation": "\"Examine\" means \"يفحص طبياً\". Example: The doctor examined the patient carefully."
  },
  {
    "id": "q_verb_sec-9_2",
    "section_id": "sec-9",
    "type": "multiple_choice",
    "question": "What does the action verb \"Diagnose\" mean?",
    "question_ar": "ما معنى الفعل \"Diagnose\"؟",
    "options": [
      "يشخص",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يشخص",
    "explanation": "\"Diagnose\" means \"يشخص\". Example: The clinic diagnosed the infection early."
  },
  {
    "id": "q_verb_sec-9_3",
    "section_id": "sec-9",
    "type": "multiple_choice",
    "question": "What does the action verb \"Prescribe\" mean?",
    "question_ar": "ما معنى الفعل \"Prescribe\"؟",
    "options": [
      "يصف دواء (روشتة)",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يصف دواء (روشتة)",
    "explanation": "\"Prescribe\" means \"يصف دواء (روشتة)\". Example: The doctor prescribed antibiotics."
  },
  {
    "id": "q_verb_sec-9_4",
    "section_id": "sec-9",
    "type": "multiple_choice",
    "question": "What does the action verb \"Recover\" mean?",
    "question_ar": "ما معنى الفعل \"Recover\"؟",
    "options": [
      "يتعافى / يشفى",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يتعافى / يشفى",
    "explanation": "\"Recover\" means \"يتعافى / يشفى\". Example: She recovered quickly from the flu."
  },
  {
    "id": "q_verb_sec-9_5",
    "section_id": "sec-9",
    "type": "multiple_choice",
    "question": "What does the action verb \"Sneeze\" mean?",
    "question_ar": "ما معنى الفعل \"Sneeze\"؟",
    "options": [
      "يعطس",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يعطس",
    "explanation": "\"Sneeze\" means \"يعطس\". Example: Cover your mouth when you sneeze."
  },
  {
    "id": "q_verb_sec-9_6",
    "section_id": "sec-9",
    "type": "multiple_choice",
    "question": "What does the action verb \"Cough\" mean?",
    "question_ar": "ما معنى الفعل \"Cough\"؟",
    "options": [
      "يكح / يسعل",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يكح / يسعل",
    "explanation": "\"Cough\" means \"يكح / يسعل\". Example: He had a dry cough all night."
  },
  {
    "id": "q_verb_sec-9_7",
    "section_id": "sec-9",
    "type": "multiple_choice",
    "question": "What does the action verb \"Faint\" mean?",
    "question_ar": "ما معنى الفعل \"Faint\"؟",
    "options": [
      "يغمى عليه",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يغمى عليه",
    "explanation": "\"Faint\" means \"يغمى عليه\". Example: She felt dizzy and fainted from dehydration."
  },
  {
    "id": "q_verb_sec-9_8",
    "section_id": "sec-9",
    "type": "multiple_choice",
    "question": "What does the action verb \"Inject\" mean?",
    "question_ar": "ما معنى الفعل \"Inject\"؟",
    "options": [
      "يحقن",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يحقن",
    "explanation": "\"Inject\" means \"يحقن\". Example: The nurse injected the vaccine gently."
  },
  {
    "id": "q_verb_sec-13_1",
    "section_id": "sec-13",
    "type": "multiple_choice",
    "question": "What does the action verb \"Wear\" mean?",
    "question_ar": "ما معنى الفعل \"Wear\"؟",
    "options": [
      "يرتدي / يلبس",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يرتدي / يلبس",
    "explanation": "\"Wear\" means \"يرتدي / يلبس\". Example: He wears a warm jacket in winter."
  },
  {
    "id": "q_verb_sec-13_2",
    "section_id": "sec-13",
    "type": "multiple_choice",
    "question": "What does the action verb \"Try on\" mean?",
    "question_ar": "ما معنى الفعل \"Try on\"؟",
    "options": [
      "يقيس ملابس",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يقيس ملابس",
    "explanation": "\"Try on\" means \"يقيس ملابس\". Example: Can I try on this shirt in medium?"
  },
  {
    "id": "q_verb_sec-13_3",
    "section_id": "sec-13",
    "type": "multiple_choice",
    "question": "What does the action verb \"Take off\" mean?",
    "question_ar": "ما معنى الفعل \"Take off\"؟",
    "options": [
      "يخلع ملابس",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يخلع ملابس",
    "explanation": "\"Take off\" means \"يخلع ملابس\". Example: Please take off your shoes at the entrance."
  },
  {
    "id": "q_verb_sec-13_4",
    "section_id": "sec-13",
    "type": "multiple_choice",
    "question": "What does the action verb \"Button\" mean?",
    "question_ar": "ما معنى الفعل \"Button\"؟",
    "options": [
      "يزرر",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يزرر",
    "explanation": "\"Button\" means \"يزرر\". Example: He buttoned his suit before the meeting."
  },
  {
    "id": "q_verb_sec-13_5",
    "section_id": "sec-13",
    "type": "multiple_choice",
    "question": "What does the action verb \"Zip\" mean?",
    "question_ar": "ما معنى الفعل \"Zip\"؟",
    "options": [
      "يقفل السوستة",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يقفل السوستة",
    "explanation": "\"Zip\" means \"يقفل السوستة\". Example: Zip up your coat, it is chilly outside."
  },
  {
    "id": "q_verb_sec-13_6",
    "section_id": "sec-13",
    "type": "multiple_choice",
    "question": "What does the action verb \"Iron\" mean?",
    "question_ar": "ما معنى الفعل \"Iron\"؟",
    "options": [
      "يكوي",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يكوي",
    "explanation": "\"Iron\" means \"يكوي\". Example: I need to iron my shirt for work."
  },
  {
    "id": "q_verb_sec-13_7",
    "section_id": "sec-13",
    "type": "multiple_choice",
    "question": "What does the action verb \"Fold\" mean?",
    "question_ar": "ما معنى الفعل \"Fold\"؟",
    "options": [
      "يطوي / يطبق",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يطوي / يطبق",
    "explanation": "\"Fold\" means \"يطوي / يطبق\". Example: She neatly folded the clean laundry."
  },
  {
    "id": "q_verb_sec-15_1",
    "section_id": "sec-15",
    "type": "multiple_choice",
    "question": "What does the action verb \"Compete\" mean?",
    "question_ar": "ما معنى الفعل \"Compete\"؟",
    "options": [
      "يتنافس",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يتنافس",
    "explanation": "\"Compete\" means \"يتنافس\". Example: Athletes from fifty nations compete today."
  },
  {
    "id": "q_verb_sec-15_2",
    "section_id": "sec-15",
    "type": "multiple_choice",
    "question": "What does the action verb \"Train\" mean?",
    "question_ar": "ما معنى الفعل \"Train\"؟",
    "options": [
      "يتدرب",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يتدرب",
    "explanation": "\"Train\" means \"يتدرب\". Example: She trains five days every week."
  },
  {
    "id": "q_verb_sec-15_3",
    "section_id": "sec-15",
    "type": "multiple_choice",
    "question": "What does the action verb \"Score\" mean?",
    "question_ar": "ما معنى الفعل \"Score\"؟",
    "options": [
      "يسجل هدفاً / نقطة",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يسجل هدفاً / نقطة",
    "explanation": "\"Score\" means \"يسجل هدفاً / نقطة\". Example: He scored the winning goal in extra time."
  },
  {
    "id": "q_verb_sec-15_4",
    "section_id": "sec-15",
    "type": "multiple_choice",
    "question": "What does the action verb \"Defeat\" mean?",
    "question_ar": "ما معنى الفعل \"Defeat\"؟",
    "options": [
      "يهزم",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يهزم",
    "explanation": "\"Defeat\" means \"يهزم\". Example: Our team defeated the champions."
  },
  {
    "id": "q_verb_sec-15_5",
    "section_id": "sec-15",
    "type": "multiple_choice",
    "question": "What does the action verb \"Stretch\" mean?",
    "question_ar": "ما معنى الفعل \"Stretch\"؟",
    "options": [
      "يمدد عضلاته",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يمدد عضلاته",
    "explanation": "\"Stretch\" means \"يمدد عضلاته\". Example: Always stretch before exercising."
  },
  {
    "id": "q_verb_sec-16_1",
    "section_id": "sec-16",
    "type": "multiple_choice",
    "question": "What does the action verb \"Kick\" mean?",
    "question_ar": "ما معنى الفعل \"Kick\"؟",
    "options": [
      "يركل",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يركل",
    "explanation": "\"Kick\" means \"يركل\". Example: He kicked the ball into the top corner."
  },
  {
    "id": "q_verb_sec-16_2",
    "section_id": "sec-16",
    "type": "multiple_choice",
    "question": "What does the action verb \"Pass\" mean?",
    "question_ar": "ما معنى الفعل \"Pass\"؟",
    "options": [
      "يمرر الكرة",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يمرر الكرة",
    "explanation": "\"Pass\" means \"يمرر الكرة\". Example: Pass the ball to the open winger."
  },
  {
    "id": "q_verb_sec-16_3",
    "section_id": "sec-16",
    "type": "multiple_choice",
    "question": "What does the action verb \"Dribble\" mean?",
    "question_ar": "ما معنى الفعل \"Dribble\"؟",
    "options": [
      "يراوغ بالكرة",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يراوغ بالكرة",
    "explanation": "\"Dribble\" means \"يراوغ بالكرة\". Example: The striker dribbled past two defenders."
  },
  {
    "id": "q_verb_sec-16_4",
    "section_id": "sec-16",
    "type": "multiple_choice",
    "question": "What does the action verb \"Tackle\" mean?",
    "question_ar": "ما معنى الفعل \"Tackle\"؟",
    "options": [
      "يقطع الكرة بمهارة",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يقطع الكرة بمهارة",
    "explanation": "\"Tackle\" means \"يقطع الكرة بمهارة\". Example: The defender made a clean tackle."
  },
  {
    "id": "q_verb_sec-16_5",
    "section_id": "sec-16",
    "type": "multiple_choice",
    "question": "What does the action verb \"Foul\" mean?",
    "question_ar": "ما معنى الفعل \"Foul\"؟",
    "options": [
      "يرتكب خطأ",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يرتكب خطأ",
    "explanation": "\"Foul\" means \"يرتكب خطأ\". Example: The referee whistled for a dangerous foul."
  },
  {
    "id": "q_verb_sec-16_6",
    "section_id": "sec-16",
    "type": "multiple_choice",
    "question": "What does the action verb \"Assist\" mean?",
    "question_ar": "ما معنى الفعل \"Assist\"؟",
    "options": [
      "يصنع هدفاً",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يصنع هدفاً",
    "explanation": "\"Assist\" means \"يصنع هدفاً\". Example: He assisted two goals in the derby."
  },
  {
    "id": "q_verb_sec-17_1",
    "section_id": "sec-17",
    "type": "multiple_choice",
    "question": "What does the action verb \"Lift\" mean?",
    "question_ar": "ما معنى الفعل \"Lift\"؟",
    "options": [
      "يرفع أوزان",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يرفع أوزان",
    "explanation": "\"Lift\" means \"يرفع أوزان\". Example: He lifts heavy dumbbells at the gym."
  },
  {
    "id": "q_verb_sec-17_2",
    "section_id": "sec-17",
    "type": "multiple_choice",
    "question": "What does the action verb \"Squat\" mean?",
    "question_ar": "ما معنى الفعل \"Squat\"؟",
    "options": [
      "يقرفص (تمرين السكوات)",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يقرفص (تمرين السكوات)",
    "explanation": "\"Squat\" means \"يقرفص (تمرين السكوات)\". Example: Squats strengthen your leg muscles."
  },
  {
    "id": "q_verb_sec-17_3",
    "section_id": "sec-17",
    "type": "multiple_choice",
    "question": "What does the action verb \"Sweat\" mean?",
    "question_ar": "ما معنى الفعل \"Sweat\"؟",
    "options": [
      "يعرق",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يعرق",
    "explanation": "\"Sweat\" means \"يعرق\". Example: I sweated through an intense cardio session."
  },
  {
    "id": "q_verb_sec-17_4",
    "section_id": "sec-17",
    "type": "multiple_choice",
    "question": "What does the action verb \"Burn\" mean?",
    "question_ar": "ما معنى الفعل \"Burn\"؟",
    "options": [
      "يحرق سعرات",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يحرق سعرات",
    "explanation": "\"Burn\" means \"يحرق سعرات\". Example: Running burns significant calories."
  },
  {
    "id": "q_verb_sec-17_5",
    "section_id": "sec-17",
    "type": "multiple_choice",
    "question": "What does the action verb \"Recover\" mean?",
    "question_ar": "ما معنى الفعل \"Recover\"؟",
    "options": [
      "يستعيد الاستشفاء العضلي",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يستعيد الاستشفاء العضلي",
    "explanation": "\"Recover\" means \"يستعيد الاستشفاء العضلي\". Example: Muscles need rest to recover properly."
  },
  {
    "id": "q_verb_sec-19_1",
    "section_id": "sec-19",
    "type": "multiple_choice",
    "question": "What does the action verb \"Commute\" mean?",
    "question_ar": "ما معنى الفعل \"Commute\"؟",
    "options": [
      "يتنقل يومياً للعمل",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يتنقل يومياً للعمل",
    "explanation": "\"Commute\" means \"يتنقل يومياً للعمل\". Example: I commute forty minutes by train daily."
  },
  {
    "id": "q_verb_sec-19_2",
    "section_id": "sec-19",
    "type": "multiple_choice",
    "question": "What does the action verb \"Board\" mean?",
    "question_ar": "ما معنى الفعل \"Board\"؟",
    "options": [
      "يصعد (طائرة / قطار / حافلة)",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يصعد (طائرة / قطار / حافلة)",
    "explanation": "\"Board\" means \"يصعد (طائرة / قطار / حافلة)\". Example: Passengers are now boarding gate four."
  },
  {
    "id": "q_verb_sec-19_3",
    "section_id": "sec-19",
    "type": "multiple_choice",
    "question": "What does the action verb \"Depart\" mean?",
    "question_ar": "ما معنى الفعل \"Depart\"؟",
    "options": [
      "يغادر / ينطلق",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يغادر / ينطلق",
    "explanation": "\"Depart\" means \"يغادر / ينطلق\". Example: The high-speed train departs at noon."
  },
  {
    "id": "q_verb_sec-19_4",
    "section_id": "sec-19",
    "type": "multiple_choice",
    "question": "What does the action verb \"Arrive\" mean?",
    "question_ar": "ما معنى الفعل \"Arrive\"؟",
    "options": [
      "يصل",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يصل",
    "explanation": "\"Arrive\" means \"يصل\". Example: The flight arrived right on schedule."
  },
  {
    "id": "q_verb_sec-19_5",
    "section_id": "sec-19",
    "type": "multiple_choice",
    "question": "What does the action verb \"Transfer\" mean?",
    "question_ar": "ما معنى الفعل \"Transfer\"؟",
    "options": [
      "يبدل خط / يحول",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يبدل خط / يحول",
    "explanation": "\"Transfer\" means \"يبدل خط / يحول\". Example: You need to transfer to the red metro line."
  },
  {
    "id": "q_verb_sec-19_6",
    "section_id": "sec-19",
    "type": "multiple_choice",
    "question": "What does the action verb \"Hail\" mean?",
    "question_ar": "ما معنى الفعل \"Hail\"؟",
    "options": [
      "يشير لتاكسي في الشارع",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يشير لتاكسي في الشارع",
    "explanation": "\"Hail\" means \"يشير لتاكسي في الشارع\". Example: We stood on the corner and hailed a cab."
  },
  {
    "id": "q_verb_sec-19_7",
    "section_id": "sec-19",
    "type": "multiple_choice",
    "question": "What does the action verb \"Delay\" mean?",
    "question_ar": "ما معنى الفعل \"Delay\"؟",
    "options": [
      "يتأخر / يؤجل",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يتأخر / يؤجل",
    "explanation": "\"Delay\" means \"يتأخر / يؤجل\". Example: The flight was delayed due to heavy fog."
  },
  {
    "id": "q_verb_sec-20_1",
    "section_id": "sec-20",
    "type": "multiple_choice",
    "question": "What does the action verb \"Decorate\" mean?",
    "question_ar": "ما معنى الفعل \"Decorate\"؟",
    "options": [
      "يزين / يديكور",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يزين / يديكور",
    "explanation": "\"Decorate\" means \"يزين / يديكور\". Example: They decorated the living room with warm lights."
  },
  {
    "id": "q_verb_sec-20_2",
    "section_id": "sec-20",
    "type": "multiple_choice",
    "question": "What does the action verb \"Furnish\" mean?",
    "question_ar": "ما معنى الفعل \"Furnish\"؟",
    "options": [
      "يفرش بالكامل",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يفرش بالكامل",
    "explanation": "\"Furnish\" means \"يفرش بالكامل\". Example: The apartment is completely furnished."
  },
  {
    "id": "q_verb_sec-20_3",
    "section_id": "sec-20",
    "type": "multiple_choice",
    "question": "What does the action verb \"Renovate\" mean?",
    "question_ar": "ما معنى الفعل \"Renovate\"؟",
    "options": [
      "يجدد / يرمم",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يجدد / يرمم",
    "explanation": "\"Renovate\" means \"يجدد / يرمم\". Example: We plan to renovate the old kitchen."
  },
  {
    "id": "q_verb_sec-20_4",
    "section_id": "sec-20",
    "type": "multiple_choice",
    "question": "What does the action verb \"Arrange\" mean?",
    "question_ar": "ما معنى الفعل \"Arrange\"؟",
    "options": [
      "يرتب / ينسق",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يرتب / ينسق",
    "explanation": "\"Arrange\" means \"يرتب / ينسق\". Example: He arranged the books alphabetically."
  },
  {
    "id": "q_verb_sec-20_5",
    "section_id": "sec-20",
    "type": "multiple_choice",
    "question": "What does the action verb \"Lock\" mean?",
    "question_ar": "ما معنى الفعل \"Lock\"؟",
    "options": [
      "يقفل بالمفتاح",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يقفل بالمفتاح",
    "explanation": "\"Lock\" means \"يقفل بالمفتاح\". Example: Make sure you lock the front door."
  },
  {
    "id": "q_verb_sec-22_1",
    "section_id": "sec-22",
    "type": "multiple_choice",
    "question": "What does the action verb \"Chop\" mean?",
    "question_ar": "ما معنى الفعل \"Chop\"؟",
    "options": [
      "يفرم / يقطع قطعاً",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يفرم / يقطع قطعاً",
    "explanation": "\"Chop\" means \"يفرم / يقطع قطعاً\". Example: Chop the onions finely on the board."
  },
  {
    "id": "q_verb_sec-22_2",
    "section_id": "sec-22",
    "type": "multiple_choice",
    "question": "What does the action verb \"Boil\" mean?",
    "question_ar": "ما معنى الفعل \"Boil\"؟",
    "options": [
      "يغلي",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يغلي",
    "explanation": "\"Boil\" means \"يغلي\". Example: Boil the water before adding pasta."
  },
  {
    "id": "q_verb_sec-22_3",
    "section_id": "sec-22",
    "type": "multiple_choice",
    "question": "What does the action verb \"Fry\" mean?",
    "question_ar": "ما معنى الفعل \"Fry\"؟",
    "options": [
      "يقلي",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يقلي",
    "explanation": "\"Fry\" means \"يقلي\". Example: Fry the potatoes in hot olive oil."
  },
  {
    "id": "q_verb_sec-22_4",
    "section_id": "sec-22",
    "type": "multiple_choice",
    "question": "What does the action verb \"Bake\" mean?",
    "question_ar": "ما معنى الفعل \"Bake\"؟",
    "options": [
      "يخبز",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يخبز",
    "explanation": "\"Bake\" means \"يخبز\". Example: She bakes delicious chocolate cookies."
  },
  {
    "id": "q_verb_sec-22_5",
    "section_id": "sec-22",
    "type": "multiple_choice",
    "question": "What does the action verb \"Pour\" mean?",
    "question_ar": "ما معنى الفعل \"Pour\"؟",
    "options": [
      "يصب / يسكب",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يصب / يسكب",
    "explanation": "\"Pour\" means \"يصب / يسكب\". Example: Pour the milk slowly into the bowl."
  },
  {
    "id": "q_verb_sec-22_6",
    "section_id": "sec-22",
    "type": "multiple_choice",
    "question": "What does the action verb \"Stir\" mean?",
    "question_ar": "ما معنى الفعل \"Stir\"؟",
    "options": [
      "يحرك / يقلب بالملعقة",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يحرك / يقلب بالملعقة",
    "explanation": "\"Stir\" means \"يحرك / يقلب بالملعقة\". Example: Stir the soup gently while simmering."
  },
  {
    "id": "q_verb_sec-22_7",
    "section_id": "sec-22",
    "type": "multiple_choice",
    "question": "What does the action verb \"Peel\" mean?",
    "question_ar": "ما معنى الفعل \"Peel\"؟",
    "options": [
      "يقشر",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يقشر",
    "explanation": "\"Peel\" means \"يقشر\". Example: Peel the apples before blending."
  },
  {
    "id": "q_verb_sec-22_8",
    "section_id": "sec-22",
    "type": "multiple_choice",
    "question": "What does the action verb \"Whisk\" mean?",
    "question_ar": "ما معنى الفعل \"Whisk\"؟",
    "options": [
      "يخفق",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يخفق",
    "explanation": "\"Whisk\" means \"يخفق\". Example: Whisk the eggs until fluffy."
  },
  {
    "id": "q_verb_sec-23_1",
    "section_id": "sec-23",
    "type": "multiple_choice",
    "question": "What does the action verb \"Shower\" mean?",
    "question_ar": "ما معنى الفعل \"Shower\"؟",
    "options": [
      "يستحم بالدش",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يستحم بالدش",
    "explanation": "\"Shower\" means \"يستحم بالدش\". Example: I shower every morning before breakfast."
  },
  {
    "id": "q_verb_sec-23_2",
    "section_id": "sec-23",
    "type": "multiple_choice",
    "question": "What does the action verb \"Rinse\" mean?",
    "question_ar": "ما معنى الفعل \"Rinse\"؟",
    "options": [
      "يشطف بالماء",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يشطف بالماء",
    "explanation": "\"Rinse\" means \"يشطف بالماء\". Example: Rinse your hands thoroughly with warm water."
  },
  {
    "id": "q_verb_sec-23_3",
    "section_id": "sec-23",
    "type": "multiple_choice",
    "question": "What does the action verb \"Brush\" mean?",
    "question_ar": "ما معنى الفعل \"Brush\"؟",
    "options": [
      "يفرش أسنانه",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يفرش أسنانه",
    "explanation": "\"Brush\" means \"يفرش أسنانه\". Example: Brush your teeth twice daily."
  },
  {
    "id": "q_verb_sec-23_4",
    "section_id": "sec-23",
    "type": "multiple_choice",
    "question": "What does the action verb \"Shave\" mean?",
    "question_ar": "ما معنى الفعل \"Shave\"؟",
    "options": [
      "يحلق",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يحلق",
    "explanation": "\"Shave\" means \"يحلق\". Example: He shaved his beard before the interview."
  },
  {
    "id": "q_verb_sec-23_5",
    "section_id": "sec-23",
    "type": "multiple_choice",
    "question": "What does the action verb \"Dry\" mean?",
    "question_ar": "ما معنى الفعل \"Dry\"؟",
    "options": [
      "يجفف بالمنشفة",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يجفف بالمنشفة",
    "explanation": "\"Dry\" means \"يجفف بالمنشفة\". Example: Dry your hair with the towel."
  },
  {
    "id": "q_verb_sec-24_1",
    "section_id": "sec-24",
    "type": "multiple_choice",
    "question": "What does the action verb \"Wake up\" mean?",
    "question_ar": "ما معنى الفعل \"Wake up\"؟",
    "options": [
      "يستيقظ",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يستيقظ",
    "explanation": "\"Wake up\" means \"يستيقظ\". Example: I usually wake up at sunrise."
  },
  {
    "id": "q_verb_sec-24_2",
    "section_id": "sec-24",
    "type": "multiple_choice",
    "question": "What does the action verb \"Get dressed\" mean?",
    "question_ar": "ما معنى الفعل \"Get dressed\"؟",
    "options": [
      "يرتدي ملابسه",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يرتدي ملابسه",
    "explanation": "\"Get dressed\" means \"يرتدي ملابسه\". Example: He got dressed in ten minutes."
  },
  {
    "id": "q_verb_sec-24_3",
    "section_id": "sec-24",
    "type": "multiple_choice",
    "question": "What does the action verb \"Prepare\" mean?",
    "question_ar": "ما معنى الفعل \"Prepare\"؟",
    "options": [
      "يجهز / يحضر",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يجهز / يحضر",
    "explanation": "\"Prepare\" means \"يجهز / يحضر\". Example: She prepares healthy lunchboxes for school."
  },
  {
    "id": "q_verb_sec-24_4",
    "section_id": "sec-24",
    "type": "multiple_choice",
    "question": "What does the action verb \"Relax\" mean?",
    "question_ar": "ما معنى الفعل \"Relax\"؟",
    "options": [
      "يسترخي / يروق",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يسترخي / يروق",
    "explanation": "\"Relax\" means \"يسترخي / يروق\". Example: I like to relax with a podcast in the evening."
  },
  {
    "id": "q_verb_sec-24_5",
    "section_id": "sec-24",
    "type": "multiple_choice",
    "question": "What does the action verb \"Fall asleep\" mean?",
    "question_ar": "ما معنى الفعل \"Fall asleep\"؟",
    "options": [
      "يستغرق في النوم",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يستغرق في النوم",
    "explanation": "\"Fall asleep\" means \"يستغرق في النوم\". Example: He fell asleep within seconds of lying down."
  },
  {
    "id": "q_verb_sec-25_1",
    "section_id": "sec-25",
    "type": "multiple_choice",
    "question": "What does the action verb \"Hire\" mean?",
    "question_ar": "ما معنى الفعل \"Hire\"؟",
    "options": [
      "يوظف / يشغل",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يوظف / يشغل",
    "explanation": "\"Hire\" means \"يوظف / يشغل\". Example: The startup hired three skilled developers."
  },
  {
    "id": "q_verb_sec-25_2",
    "section_id": "sec-25",
    "type": "multiple_choice",
    "question": "What does the action verb \"Manage\" mean?",
    "question_ar": "ما معنى الفعل \"Manage\"؟",
    "options": [
      "يدير",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يدير",
    "explanation": "\"Manage\" means \"يدير\". Example: She manages an international design team."
  },
  {
    "id": "q_verb_sec-25_3",
    "section_id": "sec-25",
    "type": "multiple_choice",
    "question": "What does the action verb \"Apply\" mean?",
    "question_ar": "ما معنى الفعل \"Apply\"؟",
    "options": [
      "يقدم على وظيفة",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يقدم على وظيفة",
    "explanation": "\"Apply\" means \"يقدم على وظيفة\". Example: I applied for the marketing director role."
  },
  {
    "id": "q_verb_sec-25_4",
    "section_id": "sec-25",
    "type": "multiple_choice",
    "question": "What does the action verb \"Resign\" mean?",
    "question_ar": "ما معنى الفعل \"Resign\"؟",
    "options": [
      "يستقيل",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يستقيل",
    "explanation": "\"Resign\" means \"يستقيل\". Example: He resigned to start his own venture."
  },
  {
    "id": "q_verb_sec-25_5",
    "section_id": "sec-25",
    "type": "multiple_choice",
    "question": "What does the action verb \"Promote\" mean?",
    "question_ar": "ما معنى الفعل \"Promote\"؟",
    "options": [
      "يرقي في المنصب",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يرقي في المنصب",
    "explanation": "\"Promote\" means \"يرقي في المنصب\". Example: The company promoted her to vice president."
  },
  {
    "id": "q_verb_sec-25_6",
    "section_id": "sec-25",
    "type": "multiple_choice",
    "question": "What does the action verb \"Delegate\" mean?",
    "question_ar": "ما معنى الفعل \"Delegate\"؟",
    "options": [
      "يفوض مهام",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يفوض مهام",
    "explanation": "\"Delegate\" means \"يفوض مهام\". Example: Effective leaders delegate routine tasks."
  },
  {
    "id": "q_verb_sec-25_7",
    "section_id": "sec-25",
    "type": "multiple_choice",
    "question": "What does the action verb \"Negotiate\" mean?",
    "question_ar": "ما معنى الفعل \"Negotiate\"؟",
    "options": [
      "يتفاوض على راتب / عقد",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يتفاوض على راتب / عقد",
    "explanation": "\"Negotiate\" means \"يتفاوض على راتب / عقد\". Example: Always negotiate your contract terms."
  },
  {
    "id": "q_verb_sec-36_1",
    "section_id": "sec-36",
    "type": "multiple_choice",
    "question": "What does the action verb \"Order\" mean?",
    "question_ar": "ما معنى الفعل \"Order\"؟",
    "options": [
      "يطلب طعام",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يطلب طعام",
    "explanation": "\"Order\" means \"يطلب طعام\". Example: Are you ready to order dinner?"
  },
  {
    "id": "q_verb_sec-36_2",
    "section_id": "sec-36",
    "type": "multiple_choice",
    "question": "What does the action verb \"Taste\" mean?",
    "question_ar": "ما معنى الفعل \"Taste\"؟",
    "options": [
      "يتذوق",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يتذوق",
    "explanation": "\"Taste\" means \"يتذوق\". Example: Taste the sauce to see if it needs salt."
  },
  {
    "id": "q_verb_sec-36_3",
    "section_id": "sec-36",
    "type": "multiple_choice",
    "question": "What does the action verb \"Serve\" mean?",
    "question_ar": "ما معنى الفعل \"Serve\"؟",
    "options": [
      "يقدم الطعام للزبائن",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يقدم الطعام للزبائن",
    "explanation": "\"Serve\" means \"يقدم الطعام للزبائن\". Example: The waiter served the soup piping hot."
  },
  {
    "id": "q_verb_sec-36_4",
    "section_id": "sec-36",
    "type": "multiple_choice",
    "question": "What does the action verb \"Chew\" mean?",
    "question_ar": "ما معنى الفعل \"Chew\"؟",
    "options": [
      "يمضغ",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يمضغ",
    "explanation": "\"Chew\" means \"يمضغ\". Example: Chew your food slowly for good digestion."
  },
  {
    "id": "q_verb_sec-36_5",
    "section_id": "sec-36",
    "type": "multiple_choice",
    "question": "What does the action verb \"Recommend\" mean?",
    "question_ar": "ما معنى الفعل \"Recommend\"؟",
    "options": [
      "يوصي / يرشح طبق",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يوصي / يرشح طبق",
    "explanation": "\"Recommend\" means \"يوصي / يرشح طبق\". Example: The chef recommended the grilled salmon."
  },
  {
    "id": "q_verb_sec-36_6",
    "section_id": "sec-36",
    "type": "multiple_choice",
    "question": "What does the action verb \"Spill\" mean?",
    "question_ar": "ما معنى الفعل \"Spill\"؟",
    "options": [
      "يسكب بدون قصد",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يسكب بدون قصد",
    "explanation": "\"Spill\" means \"يسكب بدون قصد\". Example: He accidentally spilled sauce on his shirt."
  },
  {
    "id": "q_verb_sec-36_7",
    "section_id": "sec-36",
    "type": "multiple_choice",
    "question": "What does the action verb \"Cater\" mean?",
    "question_ar": "ما معنى الفعل \"Cater\"؟",
    "options": [
      "يجهز طعام لمناسبة",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يجهز طعام لمناسبة",
    "explanation": "\"Cater\" means \"يجهز طعام لمناسبة\". Example: They catered our graduation ceremony."
  },
  {
    "id": "q_verb_sec-39_1",
    "section_id": "sec-39",
    "type": "multiple_choice",
    "question": "What does the action verb \"Sip\" mean?",
    "question_ar": "ما معنى الفعل \"Sip\"؟",
    "options": [
      "يرتشف رشفة",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يرتشف رشفة",
    "explanation": "\"Sip\" means \"يرتشف رشفة\". Example: She sipped her hot green tea slowly."
  },
  {
    "id": "q_verb_sec-39_2",
    "section_id": "sec-39",
    "type": "multiple_choice",
    "question": "What does the action verb \"Brew\" mean?",
    "question_ar": "ما معنى الفعل \"Brew\"؟",
    "options": [
      "يحضر / يخمر (شاي أو قهوة)",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يحضر / يخمر (شاي أو قهوة)",
    "explanation": "\"Brew\" means \"يحضر / يخمر (شاي أو قهوة)\". Example: He brews fresh espresso every morning."
  },
  {
    "id": "q_verb_sec-39_3",
    "section_id": "sec-39",
    "type": "multiple_choice",
    "question": "What does the action verb \"Gulp\" mean?",
    "question_ar": "ما معنى الفعل \"Gulp\"؟",
    "options": [
      "يتجرع / يبلع جرعة كبيرة",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يتجرع / يبلع جرعة كبيرة",
    "explanation": "\"Gulp\" means \"يتجرع / يبلع جرعة كبيرة\". Example: He gulped down the cold water after running."
  },
  {
    "id": "q_verb_sec-39_4",
    "section_id": "sec-39",
    "type": "multiple_choice",
    "question": "What does the action verb \"Pour\" mean?",
    "question_ar": "ما معنى الفعل \"Pour\"؟",
    "options": [
      "يصب في الكوب",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يصب في الكوب",
    "explanation": "\"Pour\" means \"يصب في الكوب\". Example: Would you like me to pour you some orange juice?"
  },
  {
    "id": "q_verb_sec-39_5",
    "section_id": "sec-39",
    "type": "multiple_choice",
    "question": "What does the action verb \"Shake\" mean?",
    "question_ar": "ما معنى الفعل \"Shake\"؟",
    "options": [
      "يرج المشروب",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يرج المشروب",
    "explanation": "\"Shake\" means \"يرج المشروب\". Example: Shake the bottle well before opening."
  },
  {
    "id": "q_verb_sec-41_1",
    "section_id": "sec-41",
    "type": "multiple_choice",
    "question": "What does the action verb \"Scrub\" mean?",
    "question_ar": "ما معنى الفعل \"Scrub\"؟",
    "options": [
      "يفرك / يدعك بشدة",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يفرك / يدعك بشدة",
    "explanation": "\"Scrub\" means \"يفرك / يدعك بشدة\". Example: He scrubbed the stubborn stain off the floor."
  },
  {
    "id": "q_verb_sec-41_2",
    "section_id": "sec-41",
    "type": "multiple_choice",
    "question": "What does the action verb \"Wipe\" mean?",
    "question_ar": "ما معنى الفعل \"Wipe\"؟",
    "options": [
      "يمسح",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يمسح",
    "explanation": "\"Wipe\" means \"يمسح\". Example: Wipe the table with a damp cloth."
  },
  {
    "id": "q_verb_sec-41_3",
    "section_id": "sec-41",
    "type": "multiple_choice",
    "question": "What does the action verb \"Mop\" mean?",
    "question_ar": "ما معنى الفعل \"Mop\"؟",
    "options": [
      "يمسح بالممسحة",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يمسح بالممسحة",
    "explanation": "\"Mop\" means \"يمسح بالممسحة\". Example: She mopped the kitchen tiles sparkling clean."
  },
  {
    "id": "q_verb_sec-41_4",
    "section_id": "sec-41",
    "type": "multiple_choice",
    "question": "What does the action verb \"Vacuum\" mean?",
    "question_ar": "ما معنى الفعل \"Vacuum\"؟",
    "options": [
      "يكنس بالمكنسة الكهربائية",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يكنس بالمكنسة الكهربائية",
    "explanation": "\"Vacuum\" means \"يكنس بالمكنسة الكهربائية\". Example: Vacuum the carpets twice a week."
  },
  {
    "id": "q_verb_sec-41_5",
    "section_id": "sec-41",
    "type": "multiple_choice",
    "question": "What does the action verb \"Disinfect\" mean?",
    "question_ar": "ما معنى الفعل \"Disinfect\"؟",
    "options": [
      "يطهر / يعقم",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يطهر / يعقم",
    "explanation": "\"Disinfect\" means \"يطهر / يعقم\". Example: Disinfect all high-touch surfaces."
  },
  {
    "id": "q_verb_sec-41_6",
    "section_id": "sec-41",
    "type": "multiple_choice",
    "question": "What does the action verb \"Dust\" mean?",
    "question_ar": "ما معنى الفعل \"Dust\"؟",
    "options": [
      "ينفض الغبار",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "ينفض الغبار",
    "explanation": "\"Dust\" means \"ينفض الغبار\". Example: Dust the bookshelf before wiping it."
  },
  {
    "id": "q_verb_sec-44_1",
    "section_id": "sec-44",
    "type": "multiple_choice",
    "question": "What does the action verb \"Teach\" mean?",
    "question_ar": "ما معنى الفعل \"Teach\"؟",
    "options": [
      "يعلم / يدرس",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يعلم / يدرس",
    "explanation": "\"Teach\" means \"يعلم / يدرس\". Example: She teaches high school biology."
  },
  {
    "id": "q_verb_sec-44_2",
    "section_id": "sec-44",
    "type": "multiple_choice",
    "question": "What does the action verb \"Study\" mean?",
    "question_ar": "ما معنى الفعل \"Study\"؟",
    "options": [
      "يذاكر",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يذاكر",
    "explanation": "\"Study\" means \"يذاكر\". Example: Students study hard for the final exam."
  },
  {
    "id": "q_verb_sec-44_3",
    "section_id": "sec-44",
    "type": "multiple_choice",
    "question": "What does the action verb \"Attend\" mean?",
    "question_ar": "ما معنى الفعل \"Attend\"؟",
    "options": [
      "يحضر في الفصل",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يحضر في الفصل",
    "explanation": "\"Attend\" means \"يحضر في الفصل\". Example: All pupils must attend morning assembly."
  },
  {
    "id": "q_verb_sec-44_4",
    "section_id": "sec-44",
    "type": "multiple_choice",
    "question": "What does the action verb \"Memorize\" mean?",
    "question_ar": "ما معنى الفعل \"Memorize\"؟",
    "options": [
      "يحفظ عن ظهر قلب",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يحفظ عن ظهر قلب",
    "explanation": "\"Memorize\" means \"يحفظ عن ظهر قلب\". Example: We memorized the poem for class."
  },
  {
    "id": "q_verb_sec-44_5",
    "section_id": "sec-44",
    "type": "multiple_choice",
    "question": "What does the action verb \"Explain\" mean?",
    "question_ar": "ما معنى الفعل \"Explain\"؟",
    "options": [
      "يشرح",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يشرح",
    "explanation": "\"Explain\" means \"يشرح\". Example: The teacher explained the formula step by step."
  },
  {
    "id": "q_verb_sec-44_6",
    "section_id": "sec-44",
    "type": "multiple_choice",
    "question": "What does the action verb \"Submit\" mean?",
    "question_ar": "ما معنى الفعل \"Submit\"؟",
    "options": [
      "يسلم واجباً أو تقريراً",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يسلم واجباً أو تقريراً",
    "explanation": "\"Submit\" means \"يسلم واجباً أو تقريراً\". Example: Remember to submit your essay by midnight."
  },
  {
    "id": "q_verb_sec-46_1",
    "section_id": "sec-46",
    "type": "multiple_choice",
    "question": "What does the action verb \"Add\" mean?",
    "question_ar": "ما معنى الفعل \"Add\"؟",
    "options": [
      "يجمع أرقام",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يجمع أرقام",
    "explanation": "\"Add\" means \"يجمع أرقام\". Example: Add five and seven to get twelve."
  },
  {
    "id": "q_verb_sec-46_2",
    "section_id": "sec-46",
    "type": "multiple_choice",
    "question": "What does the action verb \"Subtract\" mean?",
    "question_ar": "ما معنى الفعل \"Subtract\"؟",
    "options": [
      "يطرح",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يطرح",
    "explanation": "\"Subtract\" means \"يطرح\". Example: Subtract three from ten."
  },
  {
    "id": "q_verb_sec-46_3",
    "section_id": "sec-46",
    "type": "multiple_choice",
    "question": "What does the action verb \"Multiply\" mean?",
    "question_ar": "ما معنى الفعل \"Multiply\"؟",
    "options": [
      "يضرب في",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يضرب في",
    "explanation": "\"Multiply\" means \"يضرب في\". Example: Multiply four by six."
  },
  {
    "id": "q_verb_sec-46_4",
    "section_id": "sec-46",
    "type": "multiple_choice",
    "question": "What does the action verb \"Divide\" mean?",
    "question_ar": "ما معنى الفعل \"Divide\"؟",
    "options": [
      "يقسم على",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يقسم على",
    "explanation": "\"Divide\" means \"يقسم على\". Example: Divide twenty by four."
  },
  {
    "id": "q_verb_sec-46_5",
    "section_id": "sec-46",
    "type": "multiple_choice",
    "question": "What does the action verb \"Calculate\" mean?",
    "question_ar": "ما معنى الفعل \"Calculate\"؟",
    "options": [
      "يحسب",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يحسب",
    "explanation": "\"Calculate\" means \"يحسب\". Example: Calculate the total area of the triangle."
  },
  {
    "id": "q_verb_sec-46_6",
    "section_id": "sec-46",
    "type": "multiple_choice",
    "question": "What does the action verb \"Solve\" mean?",
    "question_ar": "ما معنى الفعل \"Solve\"؟",
    "options": [
      "يحل مسألة",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يحل مسألة",
    "explanation": "\"Solve\" means \"يحل مسألة\". Example: He solved the complex algebra problem."
  },
  {
    "id": "q_verb_sec-52_1",
    "section_id": "sec-52",
    "type": "multiple_choice",
    "question": "What does the action verb \"Buy\" mean?",
    "question_ar": "ما معنى الفعل \"Buy\"؟",
    "options": [
      "يشتري",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يشتري",
    "explanation": "\"Buy\" means \"يشتري\". Example: I want to buy a pair of running shoes."
  },
  {
    "id": "q_verb_sec-52_2",
    "section_id": "sec-52",
    "type": "multiple_choice",
    "question": "What does the action verb \"Browse\" mean?",
    "question_ar": "ما معنى الفعل \"Browse\"؟",
    "options": [
      "يتصفح / يتسوق بالنظر",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يتصفح / يتسوق بالنظر",
    "explanation": "\"Browse\" means \"يتصفح / يتسوق بالنظر\". Example: She spent an hour browsing the bookshop."
  },
  {
    "id": "q_verb_sec-52_3",
    "section_id": "sec-52",
    "type": "multiple_choice",
    "question": "What does the action verb \"Purchase\" mean?",
    "question_ar": "ما معنى الفعل \"Purchase\"؟",
    "options": [
      "يبتاع / يشتري رسمياً",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يبتاع / يشتري رسمياً",
    "explanation": "\"Purchase\" means \"يبتاع / يشتري رسمياً\". Example: Retain your receipt for any major purchase."
  },
  {
    "id": "q_verb_sec-52_4",
    "section_id": "sec-52",
    "type": "multiple_choice",
    "question": "What does the action verb \"Discount\" mean?",
    "question_ar": "ما معنى الفعل \"Discount\"؟",
    "options": [
      "يخفض السعر",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يخفض السعر",
    "explanation": "\"Discount\" means \"يخفض السعر\". Example: The cashier discounted the damaged item."
  },
  {
    "id": "q_verb_sec-52_5",
    "section_id": "sec-52",
    "type": "multiple_choice",
    "question": "What does the action verb \"Exchange\" mean?",
    "question_ar": "ما معنى الفعل \"Exchange\"؟",
    "options": [
      "يستبدل بقطعة أخرى",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يستبدل بقطعة أخرى",
    "explanation": "\"Exchange\" means \"يستبدل بقطعة أخرى\". Example: Can I exchange this sweater for a larger size?"
  },
  {
    "id": "q_verb_sec-52_6",
    "section_id": "sec-52",
    "type": "multiple_choice",
    "question": "What does the action verb \"Return\" mean?",
    "question_ar": "ما معنى الفعل \"Return\"؟",
    "options": [
      "يرجع السلعة",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يرجع السلعة",
    "explanation": "\"Return\" means \"يرجع السلعة\". Example: You can return unworn items within thirty days."
  },
  {
    "id": "q_verb_sec-52_7",
    "section_id": "sec-52",
    "type": "multiple_choice",
    "question": "What does the action verb \"Refund\" mean?",
    "question_ar": "ما معنى الفعل \"Refund\"؟",
    "options": [
      "يسترد المبلغ المالي",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يسترد المبلغ المالي",
    "explanation": "\"Refund\" means \"يسترد المبلغ المالي\". Example: The store refunded the full amount to my card."
  },
  {
    "id": "q_verb_sec-52_8",
    "section_id": "sec-52",
    "type": "multiple_choice",
    "question": "What does the action verb \"Checkout\" mean?",
    "question_ar": "ما معنى الفعل \"Checkout\"؟",
    "options": [
      "يحاسب عند الصندوق",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يحاسب عند الصندوق",
    "explanation": "\"Checkout\" means \"يحاسب عند الصندوق\". Example: Proceed to register three to checkout."
  },
  {
    "id": "q_verb_sec-56_1",
    "section_id": "sec-56",
    "type": "multiple_choice",
    "question": "What does the action verb \"Book\" mean?",
    "question_ar": "ما معنى الفعل \"Book\"؟",
    "options": [
      "يحجز غرفة",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يحجز غرفة",
    "explanation": "\"Book\" means \"يحجز غرفة\". Example: We booked a sea-view room online."
  },
  {
    "id": "q_verb_sec-56_2",
    "section_id": "sec-56",
    "type": "multiple_choice",
    "question": "What does the action verb \"Check in\" mean?",
    "question_ar": "ما معنى الفعل \"Check in\"؟",
    "options": [
      "يسجل وصول الفندق",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يسجل وصول الفندق",
    "explanation": "\"Check in\" means \"يسجل وصول الفندق\". Example: Hotel guests can check in after 3 PM."
  },
  {
    "id": "q_verb_sec-56_3",
    "section_id": "sec-56",
    "type": "multiple_choice",
    "question": "What does the action verb \"Check out\" mean?",
    "question_ar": "ما معنى الفعل \"Check out\"؟",
    "options": [
      "يسجل مغادرة الفندق",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يسجل مغادرة الفندق",
    "explanation": "\"Check out\" means \"يسجل مغادرة الفندق\". Example: Please settle your bill before you check out."
  },
  {
    "id": "q_verb_sec-56_4",
    "section_id": "sec-56",
    "type": "multiple_choice",
    "question": "What does the action verb \"Request\" mean?",
    "question_ar": "ما معنى الفعل \"Request\"؟",
    "options": [
      "يطلب خدمة أو شيئاً",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يطلب خدمة أو شيئاً",
    "explanation": "\"Request\" means \"يطلب خدمة أو شيئاً\". Example: I requested extra pillows from reception."
  },
  {
    "id": "q_verb_sec-56_5",
    "section_id": "sec-56",
    "type": "multiple_choice",
    "question": "What does the action verb \"Cancel\" mean?",
    "question_ar": "ما معنى الفعل \"Cancel\"؟",
    "options": [
      "يلغي الحجز",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يلغي الحجز",
    "explanation": "\"Cancel\" means \"يلغي الحجز\". Example: You can cancel free of charge until noon."
  },
  {
    "id": "q_verb_sec-56_6",
    "section_id": "sec-56",
    "type": "multiple_choice",
    "question": "What does the action verb \"Unpack\" mean?",
    "question_ar": "ما معنى الفعل \"Unpack\"؟",
    "options": [
      "يفرغ حقائب السفر",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يفرغ حقائب السفر",
    "explanation": "\"Unpack\" means \"يفرغ حقائب السفر\". Example: Unpack your suitcase and place clothes in the wardrobe."
  },
  {
    "id": "q_verb_sec-56_7",
    "section_id": "sec-56",
    "type": "multiple_choice",
    "question": "What does the action verb \"Tip\" mean?",
    "question_ar": "ما معنى الفعل \"Tip\"؟",
    "options": [
      "يعطي إكرامية / بقشيش",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يعطي إكرامية / بقشيش",
    "explanation": "\"Tip\" means \"يعطي إكرامية / بقشيش\". Example: He tipped the porter for carrying his luggage."
  },
  {
    "id": "q_verb_sec-57_1",
    "section_id": "sec-57",
    "type": "multiple_choice",
    "question": "What does the action verb \"Invest\" mean?",
    "question_ar": "ما معنى الفعل \"Invest\"؟",
    "options": [
      "يستثمر أموالاً",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يستثمر أموالاً",
    "explanation": "\"Invest\" means \"يستثمر أموالاً\". Example: They invested heavily in renewable energy."
  },
  {
    "id": "q_verb_sec-57_2",
    "section_id": "sec-57",
    "type": "multiple_choice",
    "question": "What does the action verb \"Profit\" mean?",
    "question_ar": "ما معنى الفعل \"Profit\"؟",
    "options": [
      "يربح / يستفيد",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يربح / يستفيد",
    "explanation": "\"Profit\" means \"يربح / يستفيد\". Example: The company profited from overseas expansion."
  },
  {
    "id": "q_verb_sec-57_3",
    "section_id": "sec-57",
    "type": "multiple_choice",
    "question": "What does the action verb \"Pitch\" mean?",
    "question_ar": "ما معنى الفعل \"Pitch\"؟",
    "options": [
      "يقدم عرض فكرة استثمارية",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يقدم عرض فكرة استثمارية",
    "explanation": "\"Pitch\" means \"يقدم عرض فكرة استثمارية\". Example: The founders pitched their concept to venture capitalists."
  },
  {
    "id": "q_verb_sec-57_4",
    "section_id": "sec-57",
    "type": "multiple_choice",
    "question": "What does the action verb \"Invoice\" mean?",
    "question_ar": "ما معنى الفعل \"Invoice\"؟",
    "options": [
      "يصدر فاتورة تجارية",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يصدر فاتورة تجارية",
    "explanation": "\"Invoice\" means \"يصدر فاتورة تجارية\". Example: We will invoice your company at month-end."
  },
  {
    "id": "q_verb_sec-57_5",
    "section_id": "sec-57",
    "type": "multiple_choice",
    "question": "What does the action verb \"Schedule\" mean?",
    "question_ar": "ما معنى الفعل \"Schedule\"؟",
    "options": [
      "يجدول موعداً",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يجدول موعداً",
    "explanation": "\"Schedule\" means \"يجدول موعداً\". Example: Let us schedule a conference call tomorrow."
  },
  {
    "id": "q_verb_sec-57_6",
    "section_id": "sec-57",
    "type": "multiple_choice",
    "question": "What does the action verb \"Negotiate\" mean?",
    "question_ar": "ما معنى الفعل \"Negotiate\"؟",
    "options": [
      "يتفاوض على صفقة",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يتفاوض على صفقة",
    "explanation": "\"Negotiate\" means \"يتفاوض على صفقة\". Example: Both sides negotiated a fair partnership agreement."
  },
  {
    "id": "q_verb_sec-58_1",
    "section_id": "sec-58",
    "type": "multiple_choice",
    "question": "What does the action verb \"Install\" mean?",
    "question_ar": "ما معنى الفعل \"Install\"؟",
    "options": [
      "يثبت برنامجاً",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يثبت برنامجاً",
    "explanation": "\"Install\" means \"يثبت برنامجاً\". Example: Install the latest security updates now."
  },
  {
    "id": "q_verb_sec-58_2",
    "section_id": "sec-58",
    "type": "multiple_choice",
    "question": "What does the action verb \"Download\" mean?",
    "question_ar": "ما معنى الفعل \"Download\"؟",
    "options": [
      "يحمل من الإنترنت",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يحمل من الإنترنت",
    "explanation": "\"Download\" means \"يحمل من الإنترنت\". Example: Download the installation package directly."
  },
  {
    "id": "q_verb_sec-58_3",
    "section_id": "sec-58",
    "type": "multiple_choice",
    "question": "What does the action verb \"Reboot\" mean?",
    "question_ar": "ما معنى الفعل \"Reboot\"؟",
    "options": [
      "يعيد تشغيل الجهاز",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يعيد تشغيل الجهاز",
    "explanation": "\"Reboot\" means \"يعيد تشغيل الجهاز\". Example: Reboot your computer after installing drivers."
  },
  {
    "id": "q_verb_sec-58_4",
    "section_id": "sec-58",
    "type": "multiple_choice",
    "question": "What does the action verb \"Connect\" mean?",
    "question_ar": "ما معنى الفعل \"Connect\"؟",
    "options": [
      "يتصل بشبكة",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يتصل بشبكة",
    "explanation": "\"Connect\" means \"يتصل بشبكة\". Example: Connect your laptop to the secure Wi-Fi."
  },
  {
    "id": "q_verb_sec-58_5",
    "section_id": "sec-58",
    "type": "multiple_choice",
    "question": "What does the action verb \"Backup\" mean?",
    "question_ar": "ما معنى الفعل \"Backup\"؟",
    "options": [
      "ينسخ احتياطياً",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "ينسخ احتياطياً",
    "explanation": "\"Backup\" means \"ينسخ احتياطياً\". Example: Always backup your essential files weekly."
  },
  {
    "id": "q_verb_sec-58_6",
    "section_id": "sec-58",
    "type": "multiple_choice",
    "question": "What does the action verb \"Crash\" mean?",
    "question_ar": "ما معنى الفعل \"Crash\"؟",
    "options": [
      "يتعطل فجأة (برنامج)",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يتعطل فجأة (برنامج)",
    "explanation": "\"Crash\" means \"يتعطل فجأة (برنامج)\". Example: The browser crashed while loading tabs."
  },
  {
    "id": "q_verb_sec-58_7",
    "section_id": "sec-58",
    "type": "multiple_choice",
    "question": "What does the action verb \"Browse\" mean?",
    "question_ar": "ما معنى الفعل \"Browse\"؟",
    "options": [
      "يتصفح مواقع",
      "يجري",
      "ينام",
      "ينسى"
    ],
    "correct_answer": "يتصفح مواقع",
    "explanation": "\"Browse\" means \"يتصفح مواقع\". Example: She browses technology blogs every morning."
  }
];
