const U=id=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1100&q=80`;
const SCHOOL={name:'Bright Future School',bn:'ব্রাইট ফিউচার স্কুল',address:'House 12, Road 5, Dhanmondi, Dhaka-1205, Bangladesh',phone:'+880 1712-345678',phone2:'+880 2-9612345',email:'info@brightfutureschool.edu.bd',hours:'Sat–Thu: 8:00 AM – 4:00 PM'};
const PROGRAMS=[
{icon:'bi-book-half',color:'',title:'Primary Section',bn:'প্রাথমিক বিভাগ',range:'Class One – Five',desc:'Strong foundation in Bangla, English and Mathematics with activity-based learning, phonics, handwriting and moral education.',img:U('1509062522246-3755977927d7'),points:['Activity-based learning','Phonics & handwriting','Art, music & sports']},
{icon:'bi-journal-bookmark-fill',color:'green',title:'Junior Section',bn:'জুনিয়র বিভাগ',range:'Class Six – Eight',desc:'Concept-based Science, ICT and Mathematics with regular class tests, science fair projects and English speaking practice.',img:U('1427504494785-3a9ca7044f45'),points:['Science & ICT labs','English speaking club','Monthly assessments']},
{icon:'bi-mortarboard-fill',color:'amber',title:'Secondary & SSC',bn:'মাধ্যমিক ও এসএসসি',range:'Class Nine – Ten',desc:'Science, Business Studies and Humanities groups with board-standard model tests and special SSC revision classes.',img:U('1571260899304-425eee4c7efc'),points:['Science / Business / Humanities','Board model tests','SSC revision program']}];
const CLASSES=[];
const classNames=['One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten'];
const classTeachers=['Farhana Rahman','Tanvir Ahmed','Sharmin Akter','Mahmudul Hasan','Nusrat Jahan','Ariful Islam','Roksana Begum','Kamrul Hasan','Sabina Yasmin','Rezaul Karim'];
classNames.forEach((n,i)=>{const num=i+1;CLASSES.push({id:num,name:'Class '+n,bn:'শ্রেণি '+(num),level:num<=5?'primary':num<=8?'junior':'secondary',shift:num<=5?'Morning (8:00 AM – 12:30 PM)':'Day (10:00 AM – 4:00 PM)',students:32+((num*3)%9),seats:6+((num*7)%14),teacher:classTeachers[i],fee:1800+num*150,subjects:num<=5?['Bangla','English','Mathematics','Science','Religion']:num<=8?['Bangla','English','Mathematics','Science','ICT','Social Science']:['Bangla','English','Mathematics','Physics/Chemistry','Biology/Higher Math','ICT']});});
const TEACHERS=[
{name:'Prof. Abdul Malek',role:'Principal',dept:'Administration',exp:'28 years',edu:'M.A. in English, University of Dhaka',img:U('1560250097-0b93528c311a'),bio:'Leading Bright Future School since 2008 with a vision of quality, values-based education for every child.'},
{name:'Farhana Rahman',role:'Senior Teacher, English',dept:'English',exp:'14 years',edu:'M.A. in English, Jahangirnagar University',img:U('1573496359142-b8d87734a5a2'),bio:'Heads the English department and the school debate and public speaking club.'},
{name:'Tanvir Ahmed',role:'Senior Teacher, Mathematics',dept:'Mathematics',exp:'12 years',edu:'M.Sc. in Mathematics, University of Dhaka',img:U('1507003211169-0a1dd7228f2d'),bio:'Makes mathematics joyful through problem-solving contests and the Math Olympiad team.'},
{name:'Sharmin Akter',role:'Teacher, Science',dept:'Science',exp:'10 years',edu:'M.Sc. in Physics, BUET',img:U('1580489944761-15a19d654956'),bio:'Runs the physics laboratory and mentors students for the National Science Fair.'},
{name:'Mahmudul Hasan',role:'Teacher, ICT',dept:'ICT',exp:'9 years',edu:'B.Sc. in CSE, Daffodil International University',img:U('1472099645785-5658abf4ff4e'),bio:'Teaches programming basics and leads the robotics and coding club.'},
{name:'Nusrat Jahan',role:'Teacher, Bangla',dept:'Bangla',exp:'11 years',edu:'M.A. in Bangla, University of Rajshahi',img:U('1438761681033-6461ffad8d80'),bio:'Editor of the school magazine and coordinator of cultural programs.'},
{name:'Ariful Islam',role:'Teacher, Chemistry',dept:'Science',exp:'8 years',edu:'M.Sc. in Chemistry, University of Chittagong',img:U('1500648767791-00dcc994a43e'),bio:'Known for safe, exciting chemistry demonstrations in the laboratory.'},
{name:'Roksana Begum',role:'Teacher, Social Science',dept:'Humanities',exp:'13 years',edu:'M.S.S. in Political Science, University of Dhaka',img:U('1544005313-94ddf0286df2'),bio:'Guides students in Bangladesh studies, history and civic values.'},
{name:'Kamrul Hasan',role:'Physical Education Teacher',dept:'Sports',exp:'10 years',edu:'B.P.Ed., National Sports Council',img:U('1595152772835-219674b2a8a6'),bio:'Coaches cricket, football and athletics; led the school to district championships.'}];
const FACILITIES=[
{icon:'bi-pc-display',title:'Computer & ICT Lab',desc:'40 modern computers with internet for ICT classes and coding club.'},
{icon:'bi-flask',title:'Science Laboratories',desc:'Separate Physics, Chemistry and Biology labs for practical learning.'},
{icon:'bi-book',title:'Rich Library',desc:'Over 8,000 books, journals and a quiet reading corner for students.'},
{icon:'bi-trophy',title:'Playground & Sports',desc:'Large playground for cricket, football, athletics and annual sports.'},
{icon:'bi-palette',title:'Art & Music Room',desc:'Dedicated rooms for drawing, music, dance and cultural activities.'},
{icon:'bi-shield-check',title:'Safe & Secure Campus',desc:'CCTV-monitored campus with trained security and safe pick-up system.'},
{icon:'bi-bus-front',title:'School Transport',desc:'Bus service on major Dhaka routes with trained drivers and helpers.'},
{icon:'bi-heart-pulse',title:'Medical Corner',desc:'First-aid room with a trained nurse and regular health check-ups.'}];
const NEWS=[
{id:1,cat:'Achievement',date:'2026-11-28',title:'100% Pass Rate in SSC Examination 2026',img:U('1523050854058-8df90110c9f1'),desc:'Our Class Ten students achieved a 100% pass rate in the SSC Examination, with 46 students earning GPA 5.00. The school congratulates all students, teachers and guardians for this outstanding result.'},
{id:2,cat:'Event',date:'2026-12-20',title:'Annual Sports Day 2026',img:U('1461896836934-ffe607ba8211'),desc:'The Annual Sports Day will be held on the school playground with athletics, cricket, football and fun games for guardians. All parents are warmly invited.'},
{id:3,cat:'Academic',date:'2026-12-05',title:'Science Fair Winners Announced',img:U('1532094349884-543bc11b234d'),desc:'Students of Class Eight won first prize at the district Science Fair for their low-cost water purification project.'},
{id:4,cat:'Event',date:'2026-11-15',title:'Cultural Program & Prize Giving Ceremony',img:U('1511671782779-c97d3d27a1d4'),desc:'A colourful cultural program with songs, dance, recitation and drama, followed by prize distribution for meritorious students.'},
{id:5,cat:'Academic',date:'2026-10-30',title:'English Debate Team Reaches National Round',img:U('1522202176988-66273c2fd55f'),desc:'Our debate team qualified for the national round of the Bangladesh Debate Championship after winning the Dhaka division.'},
{id:6,cat:'Admission',date:'2026-12-01',title:'Admission Open for Session 2027',img:U('1503676260728-1c00da094a0b'),desc:'Admission is now open from Class One to Class Nine for the 2027 academic session. Limited seats — apply online or visit the school office.'}];
const NOTICES=[
{id:1,cat:'Admission',date:'2026-12-01',pinned:true,title:'Admission Open: Class One to Nine (Session 2027)',body:'Admission forms are available at the school office and on this website. Required documents: birth certificate (photocopy), previous school report card, 2 passport-size photos and guardian NID photocopy. Last date of application: 28 December 2026.'},
{id:2,cat:'Exam',date:'2026-12-08',pinned:true,title:'Annual Examination Routine 2026 Published',body:'The Annual Examination for Class One to Nine will begin on 18 December 2026. Students must collect admit cards from their class teachers by 15 December. No student will be allowed in the exam hall without an admit card.'},
{id:3,cat:'Holiday',date:'2026-12-10',pinned:false,title:'Winter Vacation Notice',body:'The school will remain closed for winter vacation from 25 December 2026 to 2 January 2027. Classes will resume on 3 January 2027 as per the regular routine.'},
{id:4,cat:'Event',date:'2026-12-05',pinned:false,title:'Annual Sports Day — Guardian Invitation',body:'Annual Sports Day 2026 will be held on 20 December at the school playground from 9:00 AM. All guardians are cordially invited to attend and encourage the students.'},
{id:5,cat:'General',date:'2026-11-25',pinned:false,title:'SSC Model Test Schedule for Class Ten',body:'SSC model tests will be held every Saturday from January 2027 following the board question pattern. Attendance is compulsory for all Class Ten students.'},
{id:6,cat:'General',date:'2026-11-18',pinned:false,title:'New Library Books Arrived',body:'More than 500 new books including story books, science encyclopedias and SSC guide books have been added to the school library. Students may borrow books with their library card.'}];
const GALLERY=[
{cat:'Classroom',title:'Interactive Classroom Learning',img:U('1509062522246-3755977927d7')},
{cat:'Classroom',title:'Teacher Guiding Young Learners',img:U('1427504494785-3a9ca7044f45')},
{cat:'Classroom',title:'Students Raising Hands',img:U('1577896851231-70ef18881754')},
{cat:'Science',title:'Chemistry Laboratory',img:U('1532094349884-543bc11b234d')},
{cat:'Science',title:'Science Experiment',img:U('1507413245164-6160d8298b31')},
{cat:'Library',title:'School Library',img:U('1521587760476-6c12a4b040da')},
{cat:'Library',title:'Reading Corner',img:U('1507842217343-583bb7270b66')},
{cat:'Sports',title:'Annual Sports Day',img:U('1461896836934-ffe607ba8211')},
{cat:'Sports',title:'Football Practice',img:U('1522778119026-d647f0596c20')},
{cat:'Cultural',title:'Music & Cultural Program',img:U('1511671782779-c97d3d27a1d4')},
{cat:'Cultural',title:'Art Class Creativity',img:U('1513364776144-60967b0f800f')},
{cat:'Campus',title:'School Building',img:U('1541339907198-e08756dedf3f')}];
const TESTIMONIALS=[
{name:'Mrs. Shirin Sultana',role:'Guardian, Class Five',img:U('1544005313-94ddf0286df2'),text:'My daughter has become confident in English and mathematics. Teachers communicate with us regularly and truly care about every child.'},
{name:'Mr. Habibur Rahman',role:'Guardian, Class Ten (SSC)',img:U('1507003211169-0a1dd7228f2d'),text:'The SSC preparation program is excellent — weekly model tests, revision classes and personal mentoring helped my son achieve GPA 5.'},
{name:'Mrs. Farida Yasmin',role:'Guardian, Class Two',img:U('1438761681033-6461ffad8d80'),text:'A safe, caring environment with beautiful classrooms. My son loves going to school every morning, and that says everything.'}];
const SEARCH_INDEX=[
{t:'Home',u:'index.html',d:'Welcome to Bright Future School'},{t:'About Us',u:'about.html',d:'History, mission and vision'},{t:'Academic Programs',u:'academics.html',d:'Primary, Junior, Secondary and SSC'},{t:'Our Classes',u:'classes.html',d:'Class One to Class Ten'},{t:'Our Teachers',u:'teachers.html',d:'Meet our experienced teachers'},{t:'Admissions',u:'admissions.html',d:'Apply online for session 2027'},{t:'News & Events',u:'news-events.html',d:'Latest school news and events'},{t:'Photo Gallery',u:'gallery.html',d:'Campus life in pictures'},{t:'Notice Board',u:'notice-board.html',d:'Official school notices'},{t:'Contact Us',u:'contact.html',d:'Address, phone and inquiry form'}];
