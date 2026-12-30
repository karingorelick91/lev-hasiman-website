'use strict';
(() => {
  const results = {
    mini: { title:'מיני־קורס: 50 סימנים שימושיים', price:'49 ₪', desc:'התחלה קצרה וקלה, עם 6 שיעורים מוקלטים ותרגול עצמי. מתאים למי שרוצה להכיר את השפה לפני שמחליטים על קורס מלא.', href:'/mini-course/', cta:'למיני־קורס ב־49 ₪', alt:'/free-lesson/', altText:'קודם אשמח לשיעור חינמי' },
    full: { title:'קורס דיגיטלי מלא – רמה 1', price:'299 ₪', desc:'10 שיעורים מוקלטים, 40 תרגולים עם תשובות וסיכומים כתובים. לומדים בזמן שנוח לכם, עם גישה לחצי שנה וללא משוב אישי.', href:'/digital-course/', cta:'לקורס הדיגיטלי המלא ב־299 ₪', alt:'/free-lesson/', altText:'קודם אשמח לשיעור חינמי' },
    group1: { title:'קורס קבוצתי בזום – רמה 1', price:'2,000 ₪', desc:'10 מפגשים של שעה וחצי עם קארין בקבוצה קטנה. מתאים למתחילים שרוצים לתרגל שיחה ולקבל משוב בזמן אמת.', href:'/sign-language-course/', cta:'לפרטי הקורס הקבוצתי ולהרשמה', alt:'/courses-2027/', altText:'עוד מועדים ומסלולים קבוצתיים' },
    group2: { title:'קורס קבוצתי בזום – רמה 2', price:'2,200 ₪', desc:'למי שכבר למד רמה 1 או בעל ידע מקביל. ממשיכים להרחיב את אוצר המילים ולתרגל הבנה ושיחה. ההתאמה הסופית תלויה בידע הקודם.', href:'/level-2/', cta:'לפרטי קורס רמה 2', alt:'/courses-2027/', altText:'לכל מועדי הקבוצות' },
    group3: { title:'קורס קבוצתי בזום – רמה 3', price:'2,400 ₪', desc:'למי שכבר למד רמה 2 או בעל ידע מקביל ורוצה להמשיך ללמוד בקבוצה. ההתאמה הסופית תלויה בידע הקודם.', href:'/courses-2027/#level3', cta:'לפרטי קורס רמה 3', alt:'/private-lessons/', altText:'לחלופת שיעורים פרטיים' },
    private: { title:'שיעורים פרטיים עם קארין', price:'מ־300 ₪ לשעה', desc:'למידה אחד על אחד, בקצב שלכם ובהתאם למטרה: חזרה על סימנים, התקדמות, תרגול שיחה או הכנה אישית. בדף תמצאו גם את מחירי החבילות.', href:'/private-lessons/', cta:'לפרטי שיעורים פרטיים וחבילות', alt:'/courses-2027/', altText:'לבדיקת מסלולים קבוצתיים' }
  };
  // Recommendations honor prior knowledge, preference and budget. No questionnaire data is persisted or transmitted.
  function recommend({level,style,budget}) {
    const advanced = level==='level1' || level==='level2';
    const group = level==='level2'?'group3':level==='level1'?'group2':'group1';
    let key, why;
    if (advanced) {
      if (style==='private' || budget==='private') {key='private';why='יש לכם בסיס בשפה ואתם מחפשים למידה מותאמת אישית.';}
      else if (style==='taste' || style==='self') {key='private';why='הקורסים הדיגיטליים הקיימים מיועדים לרמת מתחילים. מסלול אישי יכול להתאים יותר לידע שכבר רכשתם.';}
      else {key=group;why='סימנתם שיש לכם ידע קודם, לכן כדאי להתקדם לרמה הבאה ולא להתחיל מחדש.';}
      if (budget==='low' || budget==='digital') {why+=' שימו לב: המסלול המומלץ עולה יותר מהתקציב שבחרתם (שיעור פרטי בודד עולה 300 ₪). אין כרגע מסלול דיגיטלי מלא לממשיכים; אפשר להמשיך להתאמן בחינם בינתיים.';}
    } else if (budget==='low' || style==='taste') {
      key='mini';why='מתאים להתחלה הדרגתית ולהיכרות עם השפה, בלי התחייבות לקורס ארוך.';
      if (style==='group' || style==='private') why+=' מסלול עם מורה יעלה יותר מהתקציב שבחרתם.';
    } else if (budget==='digital' && (style==='group'||style==='private')) {
      key='full';why='בחרתם ללמוד עם מורה, אך בתקציב שבחרתם הקורס הדיגיטלי מעניק בסיס מקיף. הוא אינו כולל משוב אישי.';
    } else if (style==='private' || (style==='unsure' && budget==='private')) {
      key='private';why='חשוב לכם מסלול אישי, עם קצב ומטרות שמתאימים לכם.';
    } else if (style==='group' || (style==='unsure' && budget==='group')) {
      key='group1';why='תרגול עם מורה וקבוצה קטנה מתאים למי שרוצה להתחיל לדבר בשפת הסימנים יחד עם אחרים.';
      if(budget==='private') why+=' אפשר להשוות גם למסלול פרטי לפי המחירים באתר.';
    } else {
      key='full';why='למידה עצמאית וגמישה עם תרגול וסיכומים, כך שתוכלו להתקדם בקצב שלכם.';
    }
    return {...results[key], key, why, budgetNote:advanced&&(budget==='low'||budget==='digital')};
  }
  if(typeof module !== 'undefined'&&module.exports) module.exports={recommend,results};
  if(typeof document==='undefined')return;
  const form=document.getElementById('match-form');
  if(!form)return;
  const steps=[...form.querySelectorAll('[data-step]')];
  const result=document.getElementById('match-result');
  const next=document.getElementById('match-next');
  const prev=document.getElementById('match-back');
  const status=document.getElementById('match-status');
  const progress=document.getElementById('match-progress');
  let index=0;
  function show(i,focus=true) {
    index=i;steps.forEach((step,n)=>step.hidden=n!==i);
    form.hidden=false;result.hidden=true;
    prev.disabled=i===0;next.textContent=i===steps.length-1?'תראו לי את המסלול שלי':'לשאלה הבאה';
    status.textContent='שאלה '+(i+1)+' מתוך '+steps.length;
    progress.value=i+1;
    next.disabled=!steps[i].querySelector('input:checked');
    if(focus)steps[i].querySelector('legend').focus({preventScroll:true});
  }
  form.addEventListener('change',()=>{next.disabled=!steps[index].querySelector('input:checked');});
  prev.addEventListener('click',()=>{if(index>0)show(index-1);});
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!steps[index].querySelector('input:checked'))return;
    if(index<steps.length-1){show(index+1);return;}
    const data=Object.fromEntries(new FormData(form));
    if(!data.level||!data.style||!data.budget)return;
    const rec=recommend(data);
    document.getElementById('result-title').textContent=rec.title;
    document.getElementById('result-price').textContent=rec.price;
    document.getElementById('result-why').textContent=rec.why;
    document.getElementById('result-desc').textContent=rec.desc;
    const a=document.getElementById('result-cta');a.href=rec.href;a.textContent=rec.cta;
    const alt=document.getElementById('result-alternative');
    alt.href=rec.budgetNote?'/fingerspelling-practice/':rec.alt;
    alt.textContent=rec.budgetNote?'לתרגול חינמי בינתיים':rec.altText;
    form.hidden=true;result.hidden=false;status.textContent='המסלול שלכם מוכן';progress.value=steps.length;
    document.getElementById('result-title').focus();
  });
  document.getElementById('match-restart').addEventListener('click',()=>{form.reset();show(0);});
  document.getElementById('match-edit').addEventListener('click',()=>show(steps.length-1));
  form.hidden=false;show(0,false);
})();