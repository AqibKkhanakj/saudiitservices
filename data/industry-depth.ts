// Extra content for each industry page, in both languages.
type Item = { title: string; description: string };
export type IndustryDepth = {
  more: string;
  start: Item[];
  measures: Item[];
  faqs: { question: string; answer: string }[];
};

export const industryDepth: Record<string, { en: IndustryDepth; ar: IndustryDepth }> = {
 "retail": {
  "en": {
   "more": "Before choosing software, it helps to trace one product from the supplier invoice to the customer receipt and note every place its name, price, or quantity is typed again. Those points usually explain stock differences and slow reporting.",
   "start": [
    {
     "title": "Clean the item master",
     "description": "Agree one code, unit, and price source for each product."
    },
    {
     "title": "Connect sales and stock",
     "description": "Bring point-of-sale, online orders, and warehouse movements into one view."
    },
    {
     "title": "Report by branch",
     "description": "Publish a daily view of sales, margin, and items running low."
    }
   ],
   "measures": [
    {
     "title": "Stock accuracy",
     "description": "How often the system quantity matches the shelf count."
    },
    {
     "title": "Out-of-stock items",
     "description": "Fast sellers that were unavailable when customers asked."
    },
    {
     "title": "Repeat purchases",
     "description": "Customers who return, tracked without manual lists."
    }
   ],
   "faqs": [
    {
     "question": "Do we need to replace our point-of-sale system?",
     "answer": "Not always. If it can export or share data reliably, we can connect it and build reporting around it."
    },
    {
     "question": "Where should a small retailer start?",
     "answer": "With item, price, and stock accuracy. Loyalty and campaigns work better once those are dependable."
    }
   ]
  },
  "ar": {
   "more": "قبل اختيار البرنامج يفيد تتبع منتج واحد من فاتورة المورد إلى إيصال العميل، وتسجيل كل موضع يُعاد فيه إدخال اسمه أو سعره أو كميته. هذه المواضع تفسر عادةً فروقات المخزون وتأخر التقارير.",
   "start": [
    {
     "title": "تنظيم ملف الأصناف",
     "description": "رمز ووحدة ومصدر سعر معتمد لكل منتج."
    },
    {
     "title": "ربط المبيعات بالمخزون",
     "description": "جمع نقاط البيع والطلبات الإلكترونية وحركة المستودع في رؤية واحدة."
    },
    {
     "title": "تقارير حسب الفرع",
     "description": "عرض يومي للمبيعات والهامش والأصناف التي أوشكت على النفاد."
    }
   ],
   "measures": [
    {
     "title": "دقة المخزون",
     "description": "مدى تطابق رصيد النظام مع الجرد الفعلي."
    },
    {
     "title": "الأصناف المنقطعة",
     "description": "منتجات سريعة البيع لم تتوفر عند طلبها."
    },
    {
     "title": "تكرار الشراء",
     "description": "العملاء العائدون دون قوائم يدوية."
    }
   ],
   "faqs": [
    {
     "question": "هل يلزم استبدال نظام نقاط البيع؟",
     "answer": "ليس دائماً. إذا كان يصدّر البيانات أو يشاركها بشكل موثوق يمكن ربطه وبناء التقارير عليه."
    },
    {
     "question": "من أين يبدأ المتجر الصغير؟",
     "answer": "من دقة الأصناف والأسعار والمخزون، ثم تأتي برامج الولاء والحملات."
    }
   ]
  }
 },
 "logistics": {
  "en": {
   "more": "Delivery businesses lose time between systems: orders arrive by phone or message, drivers report by chat, and billing waits for paper proof. A single job record from booking to invoice removes much of that delay.",
   "start": [
    {
     "title": "One job record",
     "description": "Capture customer, route, load, and price at booking."
    },
    {
     "title": "Driver updates",
     "description": "Record status, photos, and proof of delivery from a phone."
    },
    {
     "title": "Billing hand-off",
     "description": "Send completed jobs to accounting without retyping."
    }
   ],
   "measures": [
    {
     "title": "On-time delivery",
     "description": "Jobs completed within the promised window."
    },
    {
     "title": "Days to invoice",
     "description": "Time between delivery and the invoice."
    },
    {
     "title": "Cost per trip",
     "description": "Fuel, driver time, and tolls compared with revenue."
    }
   ],
   "faqs": [
    {
     "question": "Can the driver app work with weak signal?",
     "answer": "It can be designed to store updates on the phone and send them when the connection returns. We confirm which actions must work offline."
    },
    {
     "question": "Can customers see shipment status?",
     "answer": "Yes, through a simple tracking page or portal that shows only their own jobs."
    }
   ]
  },
  "ar": {
   "more": "تضيع أوقات شركات النقل بين الأنظمة: طلبات بالهاتف أو الرسائل، وتقارير السائقين عبر المحادثات، وفوترة تنتظر ورقة التسليم. سجل واحد للمهمة من الحجز إلى الفاتورة يزيل كثيراً من هذا التأخير.",
   "start": [
    {
     "title": "سجل موحد للمهمة",
     "description": "العميل والمسار والحمولة والسعر عند الحجز."
    },
    {
     "title": "تحديثات السائق",
     "description": "الحالة والصور وإثبات التسليم من الهاتف."
    },
    {
     "title": "التحويل للفوترة",
     "description": "انتقال المهام المكتملة إلى المحاسبة دون إعادة إدخال."
    }
   ],
   "measures": [
    {
     "title": "التسليم في الموعد",
     "description": "المهام المنجزة ضمن الوقت المتفق عليه."
    },
    {
     "title": "أيام إصدار الفاتورة",
     "description": "المدة بين التسليم والفاتورة."
    },
    {
     "title": "تكلفة الرحلة",
     "description": "الوقود ووقت السائق والرسوم مقارنة بالإيراد."
    }
   ],
   "faqs": [
    {
     "question": "هل يعمل تطبيق السائق مع ضعف الشبكة؟",
     "answer": "يمكن تصميمه ليحفظ التحديثات ويرسلها عند عودة الاتصال، ونحدد ما يجب أن يعمل دون إنترنت."
    },
    {
     "question": "هل يرى العميل حالة شحنته؟",
     "answer": "نعم، عبر صفحة تتبع أو بوابة تعرض مهامه فقط."
    }
   ]
  }
 },
 "healthcare": {
  "en": {
   "more": "Administrative systems in healthcare must be quick at the front desk and careful with personal information. We focus on booking, billing support, and management reporting, and define who may see each type of record before anything is built.",
   "start": [
    {
     "title": "Map the patient journey",
     "description": "Booking, arrival, service, billing, and follow-up."
    },
    {
     "title": "Set access rules",
     "description": "Roles, audit history, and data retention agreed with your compliance owner."
    },
    {
     "title": "Automate reminders",
     "description": "Appointment confirmations and follow-up messages with consent."
    }
   ],
   "measures": [
    {
     "title": "Missed appointments",
     "description": "Bookings where the patient did not attend."
    },
    {
     "title": "Waiting time",
     "description": "Time from arrival to service."
    },
    {
     "title": "Billing rejections",
     "description": "Claims or invoices returned for missing information."
    }
   ],
   "faqs": [
    {
     "question": "Do you build clinical or medical-device software?",
     "answer": "Our focus here is administrative and operational systems. Clinical requirements need qualified review and any applicable approvals."
    },
    {
     "question": "How is patient data protected?",
     "answer": "Through limited access, encryption in transit, audit logs, and hosting choices that your compliance team approves."
    }
   ]
  },
  "ar": {
   "more": "يجب أن تكون الأنظمة الإدارية الصحية سريعة عند الاستقبال وحريصة على المعلومات الشخصية. نركز على الحجز ودعم الفوترة وتقارير الإدارة، ونحدد من يطلع على كل نوع من السجلات قبل بناء أي شيء.",
   "start": [
    {
     "title": "رسم رحلة المراجع",
     "description": "الحجز والوصول والخدمة والفوترة والمتابعة."
    },
    {
     "title": "قواعد الوصول",
     "description": "أدوار وسجل تدقيق ومدة حفظ متفق عليها مع مسؤول الالتزام."
    },
    {
     "title": "تذكيرات آلية",
     "description": "تأكيد المواعيد ورسائل المتابعة بعد الموافقة."
    }
   ],
   "measures": [
    {
     "title": "المواعيد الفائتة",
     "description": "الحجوزات التي لم يحضر صاحبها."
    },
    {
     "title": "وقت الانتظار",
     "description": "من الوصول إلى تقديم الخدمة."
    },
    {
     "title": "الفواتير المرفوضة",
     "description": "ما يعاد لنقص المعلومات."
    }
   ],
   "faqs": [
    {
     "question": "هل تطورون برامج سريرية أو برمجيات أجهزة طبية؟",
     "answer": "تركيزنا هنا على الأنظمة الإدارية والتشغيلية. المتطلبات السريرية تحتاج مراجعة مختصين والموافقات اللازمة."
    },
    {
     "question": "كيف تُحمى بيانات المرضى؟",
     "answer": "بصلاحيات محدودة وتشفير أثناء النقل وسجل تدقيق واستضافة يعتمدها فريق الالتزام لديكم."
    }
   ]
  }
 },
 "hospitality": {
  "en": {
   "more": "Hotels, serviced apartments, and venues depend on many small hand-offs between reservations, housekeeping, maintenance, and finance. Making each request visible with an owner and a time prevents complaints that start as forgotten messages.",
   "start": [
    {
     "title": "List guest requests",
     "description": "Define the request types, owners, and response times."
    },
    {
     "title": "Connect bookings",
     "description": "Share arrival and room information with the teams who need it."
    },
    {
     "title": "Review daily",
     "description": "Track open requests and recurring faults by room or area."
    }
   ],
   "measures": [
    {
     "title": "Response time",
     "description": "How quickly guest requests are closed."
    },
    {
     "title": "Direct bookings",
     "description": "Share of reservations made through your own channels."
    },
    {
     "title": "Recurring faults",
     "description": "Rooms or equipment that fail repeatedly."
    }
   ],
   "faqs": [
    {
     "question": "Can you connect our property management system?",
     "answer": "It depends on the interfaces the vendor provides. We check them during discovery and explain any limit."
    },
    {
     "question": "Is a mobile app necessary for guests?",
     "answer": "Often a fast web page is enough, because guests may not install an app for a short stay."
    }
   ]
  },
  "ar": {
   "more": "تعتمد الفنادق والشقق المخدومة والقاعات على انتقال المهام بين الحجوزات والتنظيف والصيانة والمالية. إظهار كل طلب مع مسؤول ووقت يمنع الشكاوى التي تبدأ برسالة منسية.",
   "start": [
    {
     "title": "حصر طلبات النزلاء",
     "description": "أنواع الطلبات والمسؤولين وأوقات الاستجابة."
    },
    {
     "title": "ربط الحجوزات",
     "description": "مشاركة بيانات الوصول والغرف مع الفرق المعنية."
    },
    {
     "title": "مراجعة يومية",
     "description": "الطلبات المفتوحة والأعطال المتكررة حسب الغرفة أو المنطقة."
    }
   ],
   "measures": [
    {
     "title": "وقت الاستجابة",
     "description": "سرعة إغلاق طلبات النزلاء."
    },
    {
     "title": "الحجز المباشر",
     "description": "نسبة الحجوزات عبر قنواتكم."
    },
    {
     "title": "الأعطال المتكررة",
     "description": "غرف أو أجهزة تتعطل باستمرار."
    }
   ],
   "faqs": [
    {
     "question": "هل يمكن الربط مع نظام إدارة الفندق؟",
     "answer": "يعتمد على الواجهات التي يوفرها المورد، ونتحقق منها في مرحلة الاستكشاف ونوضح القيود."
    },
    {
     "question": "هل يحتاج النزيل إلى تطبيق؟",
     "answer": "غالباً تكفي صفحة ويب سريعة، فقد لا يثبت النزيل تطبيقاً لإقامة قصيرة."
    }
   ]
  }
 },
 "manufacturing": {
  "en": {
   "more": "In a factory, the gap between the production floor and the office causes late orders and surprise shortages. Recording material issues and finished quantities when they happen gives planning and finance the same picture.",
   "start": [
    {
     "title": "Define items and recipes",
     "description": "Bills of material, units, and stages for the main products."
    },
    {
     "title": "Record on the floor",
     "description": "Simple screens for issues, output, scrap, and downtime."
    },
    {
     "title": "Plan from data",
     "description": "Compare orders, stock, and capacity before promising dates."
    }
   ],
   "measures": [
    {
     "title": "Order delivery on time",
     "description": "Orders shipped by the promised date."
    },
    {
     "title": "Scrap rate",
     "description": "Material lost compared with material used."
    },
    {
     "title": "Downtime",
     "description": "Hours a line or machine was stopped, with the reason."
    }
   ],
   "faqs": [
    {
     "question": "Can machines send data automatically?",
     "answer": "Some can, through their controllers or sensors. We check what each machine supports and start manually where that is more practical."
    },
    {
     "question": "Do we need full ERP first?",
     "answer": "Not necessarily. Production recording and stock control can be a first phase that later joins ERP."
    }
   ]
  },
  "ar": {
   "more": "في المصانع تسبب الفجوة بين خط الإنتاج والمكتب تأخر الطلبات ونقص المواد المفاجئ. تسجيل صرف المواد والكميات المنتجة وقت حدوثها يعطي التخطيط والمالية صورة واحدة.",
   "start": [
    {
     "title": "تعريف الأصناف والتركيبات",
     "description": "قوائم المواد والوحدات والمراحل للمنتجات الرئيسية."
    },
    {
     "title": "التسجيل من الميدان",
     "description": "شاشات بسيطة للصرف والإنتاج والهالك والتوقف."
    },
    {
     "title": "التخطيط من البيانات",
     "description": "مقارنة الطلبات والمخزون والطاقة قبل الوعد بمواعيد."
    }
   ],
   "measures": [
    {
     "title": "التسليم في الموعد",
     "description": "الطلبات المشحونة في تاريخها."
    },
    {
     "title": "نسبة الهالك",
     "description": "المواد المفقودة مقارنة بالمستخدمة."
    },
    {
     "title": "ساعات التوقف",
     "description": "توقف الخط أو الآلة مع السبب."
    }
   ],
   "faqs": [
    {
     "question": "هل ترسل الآلات بياناتها تلقائياً؟",
     "answer": "بعضها يستطيع عبر وحدات التحكم أو الحساسات. نفحص ما تدعمه كل آلة ونبدأ يدوياً عندما يكون ذلك عملياً."
    },
    {
     "question": "هل نحتاج إلى ERP كامل أولاً؟",
     "answer": "ليس بالضرورة. يمكن البدء بتسجيل الإنتاج وضبط المخزون ثم ربطه بنظام ERP لاحقاً."
    }
   ]
  }
 },
 "professional-services": {
  "en": {
   "more": "Consultancies, engineering offices, and agencies sell time and expertise, so the key numbers are pipeline, hours, progress, and collection. When these live in separate sheets, managers discover unprofitable work only after it ends.",
   "start": [
    {
     "title": "Standardise proposals",
     "description": "Templates, rates, and approval limits."
    },
    {
     "title": "Track projects",
     "description": "Milestones, hours, documents, and client approvals."
    },
    {
     "title": "Bill on progress",
     "description": "Invoices raised from completed milestones or approved time."
    }
   ],
   "measures": [
    {
     "title": "Proposal win rate",
     "description": "Accepted proposals compared with those sent."
    },
    {
     "title": "Billable share",
     "description": "Time that can be charged compared with total time."
    },
    {
     "title": "Collection days",
     "description": "Time from invoice to payment."
    }
   ],
   "faqs": [
    {
     "question": "Will staff accept time recording?",
     "answer": "It works better when entry takes seconds and the team sees how the data improves planning, not only control."
    },
    {
     "question": "Can clients see project progress?",
     "answer": "Yes, a client portal can show milestones, documents, and pending approvals."
    }
   ]
  },
  "ar": {
   "more": "تبيع المكاتب الاستشارية والهندسية والوكالات الوقت والخبرة، فأهم أرقامها الفرص والساعات والإنجاز والتحصيل. وعندما تكون في جداول منفصلة لا تُكتشف الأعمال غير المربحة إلا بعد انتهائها.",
   "start": [
    {
     "title": "توحيد العروض",
     "description": "قوالب وأسعار وحدود اعتماد."
    },
    {
     "title": "متابعة المشاريع",
     "description": "المعالم والساعات والمستندات وموافقات العميل."
    },
    {
     "title": "الفوترة حسب الإنجاز",
     "description": "فواتير من المعالم المكتملة أو الوقت المعتمد."
    }
   ],
   "measures": [
    {
     "title": "نسبة قبول العروض",
     "description": "العروض المقبولة مقارنة بالمرسلة."
    },
    {
     "title": "الوقت القابل للفوترة",
     "description": "مقارنة بإجمالي الوقت."
    },
    {
     "title": "أيام التحصيل",
     "description": "من الفاتورة إلى الدفع."
    }
   ],
   "faqs": [
    {
     "question": "هل يتقبل الموظفون تسجيل الوقت؟",
     "answer": "ينجح أكثر عندما يستغرق الإدخال ثوانيَ ويرى الفريق أثره على التخطيط لا على الرقابة فقط."
    },
    {
     "question": "هل يتابع العميل تقدم مشروعه؟",
     "answer": "نعم، يمكن لبوابة العملاء عرض المعالم والمستندات والموافقات المعلقة."
    }
   ]
  }
 },
 "construction-real-estate": {
  "en": {
   "more": "Contractors and developers manage sites, subcontractors, purchases, and progress claims at once. Delays often come from waiting for an approval or a delivery that no one is tracking.",
   "start": [
    {
     "title": "Track requests",
     "description": "Material requests, approvals, and purchase orders per project."
    },
    {
     "title": "Report from site",
     "description": "Daily progress, photos, manpower, and issues from a phone."
    },
    {
     "title": "Control cost",
     "description": "Compare committed and actual cost with the budget."
    }
   ],
   "measures": [
    {
     "title": "Approval time",
     "description": "How long requests wait for a decision."
    },
    {
     "title": "Cost variance",
     "description": "Actual cost compared with budget by work package."
    },
    {
     "title": "Open snags",
     "description": "Defects still waiting to be closed before handover."
    }
   ],
   "faqs": [
    {
     "question": "Can it handle several projects and sites?",
     "answer": "Yes. Access, budgets, and reports can be separated by project while management sees a combined view."
    },
    {
     "question": "Can tenants or buyers raise requests?",
     "answer": "A portal can receive maintenance or handover requests and show their status."
    }
   ]
  },
  "ar": {
   "more": "يدير المقاولون والمطورون المواقع ومقاولي الباطن والمشتريات والمستخلصات في وقت واحد. وغالباً ما يأتي التأخير من انتظار اعتماد أو توريد لا يتابعه أحد.",
   "start": [
    {
     "title": "متابعة الطلبات",
     "description": "طلبات المواد والاعتمادات وأوامر الشراء لكل مشروع."
    },
    {
     "title": "تقارير من الموقع",
     "description": "التقدم اليومي والصور والعمالة والمشكلات من الهاتف."
    },
    {
     "title": "ضبط التكلفة",
     "description": "مقارنة الملتزم به والفعلي بالميزانية."
    }
   ],
   "measures": [
    {
     "title": "زمن الاعتماد",
     "description": "مدة انتظار الطلبات للقرار."
    },
    {
     "title": "انحراف التكلفة",
     "description": "الفعلي مقارنة بالميزانية لكل بند."
    },
    {
     "title": "الملاحظات المفتوحة",
     "description": "عيوب لم تُغلق قبل التسليم."
    }
   ],
   "faqs": [
    {
     "question": "هل يدعم عدة مشاريع ومواقع؟",
     "answer": "نعم، يمكن فصل الصلاحيات والميزانيات والتقارير لكل مشروع مع رؤية مجمعة للإدارة."
    },
    {
     "question": "هل يرفع المستأجر أو المشتري طلباته؟",
     "answer": "يمكن لبوابة استقبال طلبات الصيانة أو التسليم وعرض حالتها."
    }
   ]
  }
 },
 "education": {
  "en": {
   "more": "Schools, training centres, and institutes handle enquiries, enrolment, schedules, fees, and parent or trainee communication. Much of the workload is repeated questions that a clear portal can answer.",
   "start": [
    {
     "title": "Simplify enrolment",
     "description": "One online application with documents and status."
    },
    {
     "title": "Publish schedules",
     "description": "Timetables, attendance, and notices by role."
    },
    {
     "title": "Follow up fees",
     "description": "Due dates, receipts, and reminders from one record."
    }
   ],
   "measures": [
    {
     "title": "Enquiry to enrolment",
     "description": "How many enquiries become registrations."
    },
    {
     "title": "Outstanding fees",
     "description": "Amounts overdue and their age."
    },
    {
     "title": "Attendance",
     "description": "Absence patterns that need early contact."
    }
   ],
   "faqs": [
    {
     "question": "Do you replace a learning management system?",
     "answer": "Not usually. We connect administration to the learning platform you already use, or help select one."
    },
    {
     "question": "Is student information protected?",
     "answer": "Access is limited by role, and privacy requirements are agreed with your administration before launch."
    }
   ]
  },
  "ar": {
   "more": "تتعامل المدارس ومراكز التدريب والمعاهد مع الاستفسارات والتسجيل والجداول والرسوم والتواصل مع أولياء الأمور أو المتدربين. وكثير من الجهد أسئلة متكررة يمكن لبوابة واضحة أن تجيب عنها.",
   "start": [
    {
     "title": "تبسيط التسجيل",
     "description": "طلب إلكتروني واحد بالمستندات والحالة."
    },
    {
     "title": "نشر الجداول",
     "description": "الحصص والحضور والإعلانات حسب الدور."
    },
    {
     "title": "متابعة الرسوم",
     "description": "المواعيد والإيصالات والتذكيرات من سجل واحد."
    }
   ],
   "measures": [
    {
     "title": "من الاستفسار إلى التسجيل",
     "description": "نسبة الاستفسارات التي تتحول إلى تسجيل."
    },
    {
     "title": "الرسوم المتأخرة",
     "description": "المبالغ المستحقة وعمرها."
    },
    {
     "title": "الحضور",
     "description": "أنماط الغياب التي تحتاج تواصلاً مبكراً."
    }
   ],
   "faqs": [
    {
     "question": "هل تستبدلون نظام إدارة التعلم؟",
     "answer": "غالباً لا. نربط الإدارة بمنصة التعلم المستخدمة أو نساعد في اختيارها."
    },
    {
     "question": "هل بيانات الطلاب محمية؟",
     "answer": "الوصول محدود حسب الدور، ونتفق على متطلبات الخصوصية مع الإدارة قبل الإطلاق."
    }
   ]
  }
 },
 "energy": {
  "en": {
   "more": "Energy suppliers and service contractors work with strict documentation, permits, and field reporting. Systems need to show who did what, where, and when, and keep that record easy to retrieve.",
   "start": [
    {
     "title": "Organise work orders",
     "description": "Scope, permits, crew, and equipment in one place."
    },
    {
     "title": "Capture field data",
     "description": "Checklists, readings, and photos from site."
    },
    {
     "title": "Report to clients",
     "description": "Progress and compliance packs produced from recorded data."
    }
   ],
   "measures": [
    {
     "title": "Work order closure",
     "description": "Jobs completed and documented on time."
    },
    {
     "title": "Document readiness",
     "description": "Certificates and permits valid before work starts."
    },
    {
     "title": "Repeat visits",
     "description": "Jobs that needed a second trip and why."
    }
   ],
   "faqs": [
    {
     "question": "Can it follow our client's reporting format?",
     "answer": "Usually yes. We review required templates early so data is captured in the form the client expects."
    },
    {
     "question": "Do you work on industrial control systems?",
     "answer": "Our scope is business and operational software. Control systems require specialist engineering and authorisation."
    }
   ]
  },
  "ar": {
   "more": "يعمل موردو ومقاولو قطاع الطاقة بمتطلبات صارمة للتوثيق والتصاريح والتقارير الميدانية. يجب أن يوضح النظام من نفّذ ماذا وأين ومتى، وأن يسهل استرجاع السجل.",
   "start": [
    {
     "title": "تنظيم أوامر العمل",
     "description": "النطاق والتصاريح والفريق والمعدات في مكان واحد."
    },
    {
     "title": "بيانات الميدان",
     "description": "قوائم الفحص والقراءات والصور من الموقع."
    },
    {
     "title": "تقارير العملاء",
     "description": "ملفات الإنجاز والالتزام من البيانات المسجلة."
    }
   ],
   "measures": [
    {
     "title": "إغلاق أوامر العمل",
     "description": "المهام المنجزة والموثقة في وقتها."
    },
    {
     "title": "جاهزية المستندات",
     "description": "الشهادات والتصاريح سارية قبل بدء العمل."
    },
    {
     "title": "الزيارات المتكررة",
     "description": "أعمال احتاجت زيارة ثانية وسببها."
    }
   ],
   "faqs": [
    {
     "question": "هل يمكن اتباع نموذج تقارير عميلنا؟",
     "answer": "غالباً نعم. نراجع النماذج مبكراً لتُجمع البيانات بالشكل المطلوب."
    },
    {
     "question": "هل تعملون على أنظمة التحكم الصناعي؟",
     "answer": "نطاقنا برامج الأعمال والتشغيل. أنظمة التحكم تتطلب هندسة متخصصة وتصاريح."
    }
   ]
  }
 },
 "financial-services": {
  "en": {
   "more": "Financial firms need clear workflows, evidence of approvals, and careful control of access. We build supporting systems around onboarding, service requests, and reporting, and leave regulatory interpretation to your compliance function.",
   "start": [
    {
     "title": "Document the workflow",
     "description": "Steps, checks, approvers, and evidence required."
    },
    {
     "title": "Control access",
     "description": "Roles, segregation of duties, and audit trails."
    },
    {
     "title": "Monitor service",
     "description": "Queues, ageing, and exceptions on one screen."
    }
   ],
   "measures": [
    {
     "title": "Onboarding time",
     "description": "Days from application to completion."
    },
    {
     "title": "Returned applications",
     "description": "Files sent back for missing items."
    },
    {
     "title": "Ageing requests",
     "description": "Open items past their target time."
    }
   ],
   "faqs": [
    {
     "question": "Do you guarantee regulatory compliance?",
     "answer": "No software supplier can do that alone. Your compliance team defines the obligations, and we implement and document the controls agreed with them."
    },
    {
     "question": "Where can the data be hosted?",
     "answer": "Hosting is chosen with your team according to the applicable residency and security requirements."
    }
   ]
  },
  "ar": {
   "more": "تحتاج المنشآت المالية إلى مسارات عمل واضحة وإثبات للموافقات وضبط دقيق للوصول. نبني أنظمة مساندة لتهيئة العملاء وطلبات الخدمة والتقارير، ونترك تفسير المتطلبات التنظيمية لإدارة الالتزام لديكم.",
   "start": [
    {
     "title": "توثيق المسار",
     "description": "الخطوات والتحقق والمعتمدون والإثباتات."
    },
    {
     "title": "ضبط الوصول",
     "description": "الأدوار وفصل المهام وسجل التدقيق."
    },
    {
     "title": "متابعة الخدمة",
     "description": "قوائم الانتظار وأعمار الطلبات والاستثناءات في شاشة واحدة."
    }
   ],
   "measures": [
    {
     "title": "زمن تهيئة العميل",
     "description": "الأيام من الطلب إلى الاكتمال."
    },
    {
     "title": "الطلبات المعادة",
     "description": "ملفات أعيدت لنقص فيها."
    },
    {
     "title": "الطلبات المتأخرة",
     "description": "ما تجاوز الوقت المستهدف."
    }
   ],
   "faqs": [
    {
     "question": "هل تضمنون الالتزام التنظيمي؟",
     "answer": "لا يستطيع مورد برمجيات ضمان ذلك وحده. يحدد فريق الالتزام المتطلبات، وننفذ ونوثق الضوابط المتفق عليها."
    },
    {
     "question": "أين تُستضاف البيانات؟",
     "answer": "نختار الاستضافة مع فريقكم وفق متطلبات إقامة البيانات والأمن المعمول بها."
    }
   ]
  }
 },
 "ecommerce": {
  "en": {
   "more": "An online store is more than its pages: orders, payment, stock, delivery, and returns must agree. Problems appear when sales grow and staff are still copying orders between systems.",
   "start": [
    {
     "title": "Fix the catalogue",
     "description": "Clear product data, photos, variants, and Arabic and English text."
    },
    {
     "title": "Connect the order flow",
     "description": "Payment, stock, courier, and accounting hand-offs."
    },
    {
     "title": "Measure the funnel",
     "description": "See where visitors leave before paying."
    }
   ],
   "measures": [
    {
     "title": "Conversion rate",
     "description": "Visitors who complete an order."
    },
    {
     "title": "Fulfilment time",
     "description": "Hours from order to dispatch."
    },
    {
     "title": "Return rate",
     "description": "Orders sent back and the reason."
    }
   ],
   "faqs": [
    {
     "question": "Should we use a store platform or build our own?",
     "answer": "A platform suits standard selling and a quick start. Custom work fits unusual pricing, B2B accounts, or deep integration."
    },
    {
     "question": "Can you add payment and delivery providers?",
     "answer": "Yes, where the provider offers integration and approves your merchant account."
    }
   ]
  },
  "ar": {
   "more": "المتجر الإلكتروني أكثر من صفحاته: يجب أن تتوافق الطلبات والدفع والمخزون والتوصيل والمرتجعات. وتظهر المشكلات عندما تنمو المبيعات والموظفون ما زالوا ينسخون الطلبات بين الأنظمة.",
   "start": [
    {
     "title": "ترتيب الكتالوج",
     "description": "بيانات وصور وخيارات واضحة بالعربية والإنجليزية."
    },
    {
     "title": "ربط مسار الطلب",
     "description": "الدفع والمخزون وشركة الشحن والمحاسبة."
    },
    {
     "title": "قياس رحلة الشراء",
     "description": "معرفة أين يغادر الزائر قبل الدفع."
    }
   ],
   "measures": [
    {
     "title": "معدل التحويل",
     "description": "الزوار الذين يكملون الطلب."
    },
    {
     "title": "زمن التجهيز",
     "description": "الساعات من الطلب إلى الشحن."
    },
    {
     "title": "نسبة المرتجعات",
     "description": "الطلبات المعادة وأسبابها."
    }
   ],
   "faqs": [
    {
     "question": "منصة متاجر جاهزة أم متجر خاص؟",
     "answer": "الجاهزة تناسب البيع المعتاد والبدء السريع، والخاص يناسب التسعير المعقد وحسابات الشركات والربط العميق."
    },
    {
     "question": "هل تضيفون مزودي الدفع والشحن؟",
     "answer": "نعم، عندما يوفر المزود الربط ويعتمد حساب التاجر الخاص بكم."
    }
   ]
  }
 },
 "food-beverage": {
  "en": {
   "more": "Restaurants, cafés, and food producers work with short shelf life and thin margins. Knowing daily consumption, waste, and the cost of each dish matters more than a long monthly report.",
   "start": [
    {
     "title": "Define recipes",
     "description": "Ingredients, quantities, and purchase units for each item."
    },
    {
     "title": "Capture orders",
     "description": "Branch, delivery-app, and website sales in one view."
    },
    {
     "title": "Watch waste",
     "description": "Record spoilage and compare actual with expected use."
    }
   ],
   "measures": [
    {
     "title": "Food cost share",
     "description": "Ingredient cost compared with sales."
    },
    {
     "title": "Waste",
     "description": "Quantity discarded and why."
    },
    {
     "title": "Order time",
     "description": "Minutes from order to handover."
    }
   ],
   "faqs": [
    {
     "question": "Can delivery app orders reach one screen?",
     "answer": "It depends on the access each delivery platform allows. We check this before committing."
    },
    {
     "question": "Does it help with several branches?",
     "answer": "Yes. Central purchasing, transfers, and branch comparison can be included."
    }
   ]
  },
  "ar": {
   "more": "تعمل المطاعم والمقاهي ومنتجو الأغذية بصلاحية قصيرة وهوامش ضيقة. ومعرفة الاستهلاك اليومي والهدر وتكلفة كل طبق أهم من تقرير شهري طويل.",
   "start": [
    {
     "title": "تعريف الوصفات",
     "description": "المكونات والكميات ووحدات الشراء لكل صنف."
    },
    {
     "title": "جمع الطلبات",
     "description": "مبيعات الفروع وتطبيقات التوصيل والموقع في رؤية واحدة."
    },
    {
     "title": "مراقبة الهدر",
     "description": "تسجيل التالف ومقارنة الاستهلاك الفعلي بالمتوقع."
    }
   ],
   "measures": [
    {
     "title": "نسبة تكلفة الغذاء",
     "description": "تكلفة المكونات مقارنة بالمبيعات."
    },
    {
     "title": "الهدر",
     "description": "الكمية المتلفة وسببها."
    },
    {
     "title": "زمن الطلب",
     "description": "الدقائق من الطلب إلى التسليم."
    }
   ],
   "faqs": [
    {
     "question": "هل تصل طلبات تطبيقات التوصيل إلى شاشة واحدة؟",
     "answer": "يعتمد على ما تسمح به كل منصة، ونتحقق من ذلك قبل الالتزام."
    },
    {
     "question": "هل يفيد عدة فروع؟",
     "answer": "نعم، يمكن تضمين الشراء المركزي والتحويلات ومقارنة الفروع."
    }
   ]
  }
 },
 "automotive": {
  "en": {
   "more": "Dealers, workshops, rental firms, and parts suppliers track vehicles, customers, parts, and appointments. A shared history per vehicle avoids repeated questions and missed follow-ups.",
   "start": [
    {
     "title": "Vehicle and customer record",
     "description": "History, documents, and contacts in one place."
    },
    {
     "title": "Workshop flow",
     "description": "Booking, job card, parts, approval, and invoice."
    },
    {
     "title": "Reminders",
     "description": "Service, insurance, and contract dates with consent."
    }
   ],
   "measures": [
    {
     "title": "Job turnaround",
     "description": "Time a vehicle stays in the workshop."
    },
    {
     "title": "Parts availability",
     "description": "Jobs delayed waiting for a part."
    },
    {
     "title": "Returning customers",
     "description": "Vehicles that come back for scheduled service."
    }
   ],
   "faqs": [
    {
     "question": "Can customers approve a repair estimate online?",
     "answer": "Yes, the estimate can be sent with photos and the decision recorded on the job card."
    },
    {
     "question": "Can it manage a rental fleet?",
     "answer": "Bookings, contracts, maintenance dates, and vehicle status can be included in the scope."
    }
   ]
  },
  "ar": {
   "more": "يتابع الوكلاء والورش وشركات التأجير وموردو قطع الغيار المركبات والعملاء والقطع والمواعيد. سجل موحد لكل مركبة يمنع تكرار الأسئلة وضياع المتابعة.",
   "start": [
    {
     "title": "سجل المركبة والعميل",
     "description": "التاريخ والمستندات وجهات الاتصال في مكان واحد."
    },
    {
     "title": "مسار الورشة",
     "description": "الحجز وأمر العمل والقطع والموافقة والفاتورة."
    },
    {
     "title": "التذكيرات",
     "description": "مواعيد الصيانة والتأمين والعقود بعد الموافقة."
    }
   ],
   "measures": [
    {
     "title": "مدة بقاء المركبة",
     "description": "الوقت داخل الورشة."
    },
    {
     "title": "توفر القطع",
     "description": "أعمال تأخرت بانتظار قطعة."
    },
    {
     "title": "عودة العملاء",
     "description": "مركبات تعود للصيانة الدورية."
    }
   ],
   "faqs": [
    {
     "question": "هل يوافق العميل على تقدير الإصلاح إلكترونياً؟",
     "answer": "نعم، يمكن إرسال التقدير مع الصور وتسجيل القرار في أمر العمل."
    },
    {
     "question": "هل يدير أسطول تأجير؟",
     "answer": "يمكن تضمين الحجوزات والعقود ومواعيد الصيانة وحالة المركبة."
    }
   ]
  }
 }
};
