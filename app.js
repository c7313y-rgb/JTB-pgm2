const works=[
['tokyo','星野小学校 6年','星を運ぶ郵便屋さん','assets/work_hoshino.jpg','宇宙郵便局から届く手紙を通じて、ふるさとの未来を考える物語。'],
['nagano','みどり中学校 2年','森のドラゴンと約束の種','assets/work_midori.jpg','環境課題をファンタジーで表現し、AI画像生成と手描きラフを組み合わせた作品。'],
['special','さくら特別支援学校','ねこのパン屋さん','assets/work_sakura.jpg','読み聞かせしやすい短文と大きな絵で構成した作品。'],
['kanagawa','港中学校 3年','10年後のぼくらの町','assets/work_minato.jpg','地域交通・商店街・観光を題材に未来の町を絵本化。'],
['tokyo','青空小学校 5年','雨の日の虹ロボット','assets/work_aozora.jpg','友だちを助けるロボットの物語。班で構成を相談し完成。']
];
function render(){const q=document.getElementById('q').value;const f=document.getElementById('filter').value;document.getElementById('grid').innerHTML=works.filter(w=>(f==='all'||w[0]===f)&&(!q||(w[1]+w[2]+w[4]).includes(q))).map(w=>`<article class='work'><img src='${w[3]}'><span class='tag'>${w[1]}</span><h3>${w[2]}</h3><p>${w[4]}</p><a class='btn' href='https://example.com/book-demo' target='_blank'>閲覧・購入ページへ</a></article>`).join('')}
function calc(){const f=document.getElementById('form');const unit=Number(f.program.value);const students=Number(f.students.value);const name=unit===6800?'小中学生90分':'中高生180分';const support=80000;const subtotal=unit*students+support;const tax=Math.floor(subtotal*0.1);const total=subtotal+tax;const data={school:f.school.value,region:f.region.value,date:f.date.value,program:'フレーベル館 AI絵本メーカー '+name,students:students,teachers:Number(f.teachers.value),unit_price_tax_excluded:unit,support_fee_tax_excluded:support,total_tax_included:total,official_application_url:'https://c7313y-rgb.github.io/JTB-pgm/'};document.getElementById('result').innerHTML=`生徒単価：¥${unit.toLocaleString()}<br>運営サポート：¥${support.toLocaleString()}<br><b>税込概算：¥${total.toLocaleString()}</b>`;document.getElementById('json').textContent=JSON.stringify(data,null,2)}
function copyJson(){navigator.clipboard.writeText(document.getElementById('json').textContent)}
render();calc();